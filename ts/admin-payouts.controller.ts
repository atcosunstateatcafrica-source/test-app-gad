// NestJS staff back-office payouts for the naira-pay-demo fixture. Staff and admin accounts are in
// scope of PCI DSS Requirement 8, so GAD-005 keeps its full tier in this file (binding_only paths).
import { Body, Controller, Param, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard, RolesGuard } from "./guards";
import { audit_log } from "./security";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("admin/payouts")
export class AdminPayoutsController {
  constructor(private readonly svc: PayoutService) {}

  @Post(":id/approve")
  approve(@Param("id") id: string, @Body() dto: ApprovePayoutDto) {  // gad-expect: GAD-005 T1
    audit_log("payout.approved", { id, by: dto.staffId });
    return this.svc.approve(id);
  }
}
