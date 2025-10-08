import * as mongoose from "mongoose";
import * as _ from "lodash";
import * as moduleConfig from "../module.json";

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { EntitiesService, BaseService } from "@shopstack/cc-core-lib/core";
import { ClsService } from "nestjs-cls";
import { SaleOrderItem, SaleOrderItemSchema } from "./sale_order_item.schema";
import { SaleOrderItemLayout } from "./sale_order_item.layout";
import { DiscountType, SaleOrder } from "../sale_orders/sale_order.schema";

const { code, name } = moduleConfig;

@Injectable()
export class SaleOrderItemService extends BaseService<SaleOrderItem> {
  constructor(
    readonly cls: ClsService,
    private entitiesService: EntitiesService,
    @InjectModel(`${code}_${_.snakeCase(SaleOrderItem.name)}`)
    protected model: mongoose.Model<SaleOrderItem>,
    @InjectModel(`${code}_${_.snakeCase(SaleOrder.name)}`)
    protected saleOrderModel: mongoose.Model<SaleOrder>
  ) {
    super(cls, model);
  }

  public async init(): Promise<string> {
    SaleOrderItemService.prefix = code;
    await this.entitiesService.refreshSystemSchema(
      SaleOrderItemService,
      this.model,
      SaleOrderItem,
      SaleOrderItemSchema,
      { layouts: SaleOrderItemLayout }
    );
    return `[${_.toUpper(name)} MODULE] ${_.snakeCase(SaleOrderItem.name)}`;
  }

  private async _summarySubTotal(data: SaleOrderItem): Promise<number> {
    return data.quantity * data.unit_price;
  }

  public async create(data: SaleOrderItem): Promise<SaleOrderItem> {
    data.sub_total = await this._summarySubTotal(data);
    await super.create(data);
    await this._updateSaleOrderTotalAmount(data);
    return data;
  }

  private async _updateSaleOrderTotalAmount(
    data: SaleOrderItem
  ): Promise<void> {
    let saleOrderData = await this.saleOrderModel
      .findOne({ id: data.order_id })
      .exec();
    saleOrderData.sub_total += data.sub_total;

    // calcurate discount
    if (saleOrderData.discount_type === DiscountType.PERCENTAGE) {
      const result = await this._calPercentageDiscount(
        saleOrderData.sub_total,
        saleOrderData.discount_amount
      );
      saleOrderData.total_amount = result;
    }

    if (saleOrderData.discount_type === DiscountType.AMOUNT) {
      saleOrderData.total_amount = saleOrderData.sub_total - saleOrderData.discount_amount;
    }

    await saleOrderData.save();
  }

  private async _calPercentageDiscount(total: number, discountAmount: number): Promise<number> {
    return total - ((total * discountAmount) / 100);
  }
}
