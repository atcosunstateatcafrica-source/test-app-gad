// NestJS open-banking controllers for the naira-pay-demo fixture (GAD-010: consent checked on every call).
import { Controller, Get, Param, Post, Req, UseGuards } from "@nestjs/common";
import { ConsentGuard, JwtAuthGuard } from "./guards";
import { validate_consent } from "./security";

@Controller("open-banking/accounts")
export class OpenBankingAccountsController {
  constructor(private readonly consentService: ConsentService, private readonly svc: AccountsService) {}

  @Get(":id/transactions")
  listTransactions(@Param("id") id: string) {  // gad-expect: GAD-010
    return this.svc.transactions(id);
  }

  @Get(":id/balance")
  balance(@Param("id") id: string, @Req() req: Request) {  // compliant: org consent check called
    validate_consent(req, "balance");
    return this.svc.balance(id);
  }

  @Get(":id/owner")
  @UseGuards(JwtAuthGuard, ConsentGuard)
  owner(@Param("id") id: string) {  // compliant: consent guard on the route
    return this.svc.owner(id);
  }

  @Post(":id/refresh")
  async refresh(@Req() req: Request) {  // compliant: consent service called
    await this.consentService.assertActive(req.headers["x-consent-id"]);
    return this.svc.refresh();
  }
}

@UseGuards(JwtAuthGuard)
@Controller("open-banking/beneficiaries")
export class OpenBankingBeneficiariesController {
  @Get()
  list() {  // gad-expect: GAD-010
    return [];
  }
}

@Controller("open-banking/payments")
@UseGuards(JwtAuthGuard, ConsentGuard)
export class OpenBankingPaymentsController {
  @Post()
  create() {  // compliant for GAD-010: consent guard on the whole controller; gad-expect: GAD-005 T1 gad-expect: GAD-008
    return {};
  }
}

@Controller("users")
export class UsersController {
  @Get("open-banking/statements")
  statements() {  // gad-expect: GAD-010
    return [];
  }

  @Get("profile")
  profile() {  // compliant: not an open-banking route
    return {};
  }
}
