// NestJS and Express money-moving routes for the naira-pay-demo fixture
// (GAD-005: MFA on money-moving endpoints; GAD-008: an audit entry for every money movement).
// Customer-facing file: GAD-005 is advisory here (T3, see binding_only in the rule).
import { Body, Controller, Get, Param, Patch, Post, UseGuards, UseInterceptors } from "@nestjs/common";
import express from "express";
import { JwtAuthGuard, MfaGuard } from "./guards";
import { AuditInterceptor } from "./interceptors";
import { requireMfa, audit_log } from "./security";

@Controller("transfers")
export class TransfersController {
  constructor(private readonly svc: TransferService, private readonly auditService: AuditService) {}

  @Post()
  create(@Body() dto: CreateTransferDto) {  // gad-expect: GAD-005 T3 gad-expect: GAD-008
    // TODO: MFA and an audit entry (comments alone do not count)
    return this.svc.create(dto);
  }

  @Post(":id/confirm")
  @UseGuards(JwtAuthGuard, MfaGuard)
  async confirm(@Param("id") id: string) {  // compliant: guard on the route, service records the entry
    await this.auditService.record("transfer.confirmed", { id });
    return this.svc.confirm(id);
  }

  @Get(":id")
  find(@Param("id") id: string) {  // compliant: read-only route
    return this.svc.find(id);
  }
}

@UseGuards(JwtAuthGuard, MfaGuard)
@UseInterceptors(AuditInterceptor)
@Controller("payouts")
export class PayoutsController {
  constructor(private readonly svc: PayoutService) {}

  @Post()
  create(@Body() dto: CreatePayoutDto) {  // compliant: guard and interceptor on the class
    return this.svc.create(dto);
  }
}

@UseGuards(JwtAuthGuard)
@Controller("wallet")
export class WalletController {
  constructor(private readonly svc: WalletService) {}

  @Post("withdrawals")
  withdraw(@Body() dto: WithdrawDto) {  // gad-expect: GAD-005 T3 gad-expect: GAD-008
    return this.svc.withdraw(dto);
  }

  @Patch("payments/:id")
  async updatePayment(@Param("id") id: string, @Body() dto: UpdatePaymentDto) {  // gad-expect: GAD-005 T3
    audit_log("payment.updated", { id });
    return this.svc.updatePayment(id, dto);
  }

  @Post("settings")
  saveSettings(@Body() dto: SettingsDto) {  // compliant: not money-moving
    return this.svc.saveSettings(dto);
  }
}

const router = express.Router();

router.post("/v1/transfers", async (req, res) => {  // gad-expect: GAD-005 T3 gad-expect: GAD-008
  res.json(await transferService.create(req.body));
});

router.post("/v1/payouts", requireMfa, async (req, res) => {  // compliant: middleware on the route, entry written
  audit_log("payout.created", { amount: req.body.amount });
  res.json(await payoutService.create(req.body));
});

router.get("/v1/transfers/:id", async (req, res) => {  // compliant: read-only route
  res.json(await transferService.find(req.params.id));
});

export default router;
