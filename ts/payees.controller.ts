// NestJS and Express payee changes for the naira-pay-demo fixture (GAD-020: notify the account holder).
import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import express from "express";

@Controller("beneficiaries")
export class BeneficiariesController {
  constructor(private readonly svc: BeneficiaryService, private readonly notificationService: NotificationService) {}

  @Post()
  async create(@Body() dto: CreateBeneficiaryDto) {
    const beneficiary = await this.svc.create(dto);
    await this.notificationService.send(beneficiary.id, "A new beneficiary was added to your account");
    return beneficiary;
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {  // compliant: notification service called
    await this.svc.remove(id);
    await this.notificationService.send(id, "A beneficiary was removed from your account");
  }

  @Get()
  list() {  // compliant: read-only route
    return this.svc.list();
  }
}

export class ProfileService {
  async changeEmail(user: User, email: string) {
    const oldPhone = user.phone;
    user.email = email;
    await user.save();
    await sendSms(oldPhone, "Your e-mail address was changed");
  }

  async updatePhone(user: User, phone: string) {  // compliant: SMS sent to the old number
    const oldPhone = user.phone;
    user.phone = phone;
    await user.save();
    await sendSms(oldPhone, "Your phone number was changed");
  }
}

const router = express.Router();

router.put("/payees/:id", async (req, res) => {
  const payee = await payees.update(req.params.id, req.body);
  await notify_account_holder(req.user, "A payee on your account was changed");
  res.json(payee);
});

router.post("/payees", async (req, res) => {  // compliant: org notification function
  const payee = await payees.add(req.user, req.body);
  await notify_account_holder(req.user, "A new payee was added");
  res.json(payee);
});
