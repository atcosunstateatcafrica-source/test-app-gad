// NestJS JWT module settings for the naira-pay-demo fixture (GAD-023: tokens expire).
import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";

@Module({
  imports: [
    JwtModule.register({ secret: process.env.JWT_SECRET }),  // gad-expect: GAD-023
    JwtModule.registerAsync({  // gad-expect: GAD-023
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({ secret: config.get("jwt.secret") }),
    }),
  ],
})
export class LegacyAuthModule {}

@Module({
  imports: [
    JwtModule.register({ secret: process.env.JWT_SECRET, signOptions: { expiresIn: "15m" } }),  // compliant
    JwtModule.registerAsync({  // compliant: expiresIn from configuration
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({ secret: config.get("jwt.secret"), signOptions: { expiresIn: config.get("jwt.expiresIn") } }),
    }),
  ],
})
export class AuthModule {}
