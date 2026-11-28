// TypeScript card models for the naira-pay-demo fixture (GAD-003: CVV and PIN never stored).
import { Column, DataType, Model, Table } from "sequelize-typescript";
import { Prop, Schema as MongoSchema } from "@nestjs/mongoose";
import { IsString, Length } from "class-validator";
import { Schema } from "mongoose";

// --- CVV or PIN defined as a database column ---

@Table({ tableName: "cards" })
export class Card extends Model {
  @Column({ type: DataType.STRING, allowNull: false })
  cvv!: string;  // gad-expect: GAD-003

  @Column
  cardPin!: string;  // gad-expect: GAD-003

  @Column(DataType.STRING)
  last4!: string;  // compliant: last four digits only

  @Column(DataType.STRING)
  cardToken!: string;  // compliant: processor token, not card data
}

@MongoSchema()
export class SavedCard {
  @Prop() cvc: string;  // gad-expect: GAD-003

  @Prop() brand: string;  // compliant: not card data
}

export const LegacyCard = sequelize.define("LegacyCard", {
  cvv2: DataType.STRING,  // gad-expect: GAD-003
  expiryMonth: DataType.INTEGER,  // compliant
});

export const CardSchema = new Schema({
  card_pin: { type: String },  // gad-expect: GAD-003
  last4: String,  // compliant
});

// --- compliant lookalike: request DTO, CVV received for authorisation and not stored ---

export class ChargeCardDto {
  @IsString()
  @Length(3, 4)
  cvv: string;  // compliant: validation decorators only, not a column
}
