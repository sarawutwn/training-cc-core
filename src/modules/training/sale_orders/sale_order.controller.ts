import * as moduleConfig from "../module.json";

import { Body, Controller, Param, Patch } from "@nestjs/common";
import { SaleOrderService } from "./sale_order.service";
import { ApiTags } from "@nestjs/swagger";

const { code, name } = moduleConfig;

@ApiTags(`${code} Module`)
@Controller(`${code}_sale_orders`)
export class SaleOrderController {
    constructor(protected readonly service: SaleOrderService) {}

    @Patch("/approve/:order_id")
    async ApproveOrder(@Param("order_id") order_id: string, @Body() body: any) {
        await this.service.approveOrder(order_id, body);
        return { status: "success" }
    }

    @Patch("/reject/:order_id")
    async RejectOrder(@Param("order_id") order_id: string, @Body() body: any) {
        await this.service.rejectOrder(order_id, body);
        return { status: "success" }
    }
}

