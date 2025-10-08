import * as _ from "lodash";
import { MongooseModule } from "@nestjs/mongoose";
import * as moduleConfig from "./module.json";

import { Module } from "@nestjs/common";
import { EntitiesModule, SettingModule } from "@shopstack/cc-core-lib/core";
import { ClsModule } from "nestjs-cls";
import { SaleOrderService } from "./sale_orders/sale_order.service";
import { SaleOrder, SaleOrderSchema } from "./sale_orders/sale_order.schema";
import { SaleOrderItem, SaleOrderItemSchema } from "./sale_order_items/sale_order_item.schema";
import { TrainingSettingService } from "./setting/setting.service";
import { SaleOrderItemService } from "./sale_order_items/sale_order_item.service";
import { SaleOrderController } from "./sale_orders/sale_order.controller";

const { code } = moduleConfig;

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: `${code}_${_.snakeCase(SaleOrder.name)}`,
        useFactory: () => {
          return SaleOrderSchema;
        },
      },
      {
        name: `${code}_${_.snakeCase(SaleOrderItem.name)}`,
        useFactory: () => {
          return SaleOrderItemSchema;
        },
      },
    ]),
    ClsModule,
    EntitiesModule,
    SettingModule,
  ],
  controllers: [SaleOrderController],
  providers: [TrainingSettingService, SaleOrderService, SaleOrderItemService],
})
export class TrainingModule {}
