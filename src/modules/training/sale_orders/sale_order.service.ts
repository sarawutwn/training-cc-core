import * as mongoose from "mongoose";
import * as _ from "lodash";
import * as moduleConfig from "../module.json";

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { EntitiesService, BaseService } from "@shopstack/cc-core-lib/core";
import { ClsService } from "nestjs-cls";
import { SaleOrderLayout } from "./sale_order.layout";
import { SaleOrder, SaleOrderSchema } from "./sale_order.schema";
import * as dayjs from "dayjs";

const { code, name } = moduleConfig;

@Injectable()
export class SaleOrderService extends BaseService<SaleOrder> {
  constructor(
    readonly cls: ClsService,
    private entitiesService: EntitiesService,
    @InjectModel(`${code}_${_.snakeCase(SaleOrder.name)}`)
    protected model: mongoose.Model<SaleOrder>
  ) {
    super(cls, model);
  }

  public async init(): Promise<string> {
    SaleOrderService.prefix = code;
    await this.entitiesService.refreshSystemSchema(
      SaleOrderService,
      this.model,
      SaleOrder,
      SaleOrderSchema,
      { layouts: SaleOrderLayout }
    );
    return `[${_.toUpper(name)} MODULE] ${_.snakeCase(SaleOrder.name)}`;
  }

  private async _generateOrderNo(data: SaleOrder): Promise<string> {
    const prefix = `SO${dayjs(data.order_date).format("YY")}${dayjs(
      data.order_date
    ).format("MM")}`;

    const latestOrder = await this.model
      .findOne({ order_no: { $regex: `^${prefix}` } })
      .sort({ order_no: -1 })
      .exec();

    const runningNo = latestOrder
      ? Number(latestOrder.order_no.slice(prefix.length)) + 1
      : 1;

    const padded = runningNo.toString().padStart(4, "0");

    return `${prefix}${padded}`;
  }

  public async create(data: SaleOrder): Promise<SaleOrder> {
    data.order_no = await this._generateOrderNo(data);
    return super.create(data);
  }

  public async approveOrder(orderId: string, body: any): Promise<void> {
    await this.model
      .updateOne(
        { _id: orderId },
        {
          status: "APPROVED",
          approved_by: body.approved_by,
          approved_at: new Date(),
        },
        { new: true }
      )
      .exec();
  }

  public async rejectOrder(orderId: string, body: any): Promise<void> {
    await this.model
      .updateOne(
        { _id: orderId },
        {
          status: "REJECTED",
          rejected_by: body.rejected_by,
          rejected_at: new Date(),
        },
        { new: true }
      )
      .exec();
  }
}
