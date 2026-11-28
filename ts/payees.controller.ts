// NestJS and Express payee changes for the naira-pay-demo fixture (GAD-020: notify the account holder).
import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import express from "express";

@Controller("beneficiaries")
export class BeneficiariesController {
  constructor(private readonly svc: BeneficiaryService, private readonly notificationService: NotificationService) {}

  @Post()
  create(@Body() dto: CreateBeneficiaryDto) {  // gad-expect: GAD-020
    return this.svc.create(dto);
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
  async changeEmail(user: User, email: string) {  // gad-expect: GAD-020
    user.email = email;
    await user.save();
  }

  async updatePhone(user: User, phone: string) {  // compliant: SMS sent to the old number
    const oldPhone = user.phone;
    user.phone = phone;
    await user.save();
    await sendSms(oldPhone, "Your phone number was changed");
  }
}

const router = express.Router();

router.put("/payees/:id", async (req, res) => {  // gad-expect: GAD-020
  res.json(await payees.update(req.params.id, req.body));
});

router.post("/payees", async (req, res) => {  // compliant: org notification function
  const payee = await payees.add(req.user, req.body);
  await notify_account_holder(req.user, "A new payee was added");
  res.json(payee);
});
