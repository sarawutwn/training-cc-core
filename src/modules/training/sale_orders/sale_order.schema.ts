import * as mongoose from "mongoose";
import { Prop, Schema } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { BaseSchema, BaseSchemaFactory } from "@shopstack/cc-core-lib/core";

export enum Status {
  DRAFT = "DRAFT",
  WAITING_APPROVAL = "WAITING_APPROVAL",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  CONFIRMED = "CONFIRMED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum DiscountType {
  PERCENTAGE = "PERCENTAGE",
  AMOUNT = "AMOUNT",
}

@Schema({
  strict: false,
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class SaleOrder extends BaseSchema {
  @Prop({ required: true })
  order_no: string;

  @Prop({ required: true })
  order_date: Date;

  @Prop({ required: true })
  customer_name: string;

  @Prop({ default: 0 })
  sub_total: number;

  @Prop()
  discount_type: DiscountType;

  @Prop()
  discount_value: number;

  @Prop()
  discount_amount: number;

  @Prop({ default: 0 })
  total_amount: number;

  @Prop()
  remark: string;

  @Prop()
  approved_by: string;

  @Prop()
  approved_at: Date;

  @Prop()
  rejected_by: string;

  @Prop()
  rejected_at: Date;

  @Prop()
  cancelled_by: string;

  @Prop()
  cancelled_at: Date;
}

export const SaleOrderSchema = BaseSchemaFactory.createForClass(SaleOrder);

// Add virtual for items
SaleOrderSchema.virtual("order_items", {
  ref: "SaleOrderItem",
  localField: "_id",
  foreignField: "order_id",
});
