import * as mongoose from "mongoose";
import { Prop, Schema } from "@nestjs/mongoose";
import { Types } from 'mongoose';
import { BaseSchema, BaseSchemaFactory } from "@shopstack/cc-core-lib/core";

@Schema({ strict: false, timestamps: true })
export class SaleOrderItem extends BaseSchema {
  @Prop({ type: Types.ObjectId, ref: 'SaleOrder', required: true })
  order_id: Types.ObjectId;

  @Prop({ required: true })
  item_no: number;

  @Prop({ required: true })
  product_name: string;

  @Prop({ required: true })
  sku: string;

  @Prop({ required: true })
  quantity: number;

  @Prop({ required: true })
  unit_price: number;

  @Prop({ required: true })
  sub_total: number;
}



export const SaleOrderItemSchema = BaseSchemaFactory.createForClass(
  SaleOrderItem
);
