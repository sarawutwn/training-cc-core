/***
 * This example structure when developer config custom module
 * const CUSTOM_MODULES = [
 * { module: CarriersModule, services: [CarrierCarrierService, CarrierLogService] },
 * { module: CustomersModule, services: [CustomerService, AddressService] },
 * { module: ProductsModule, services: [ProductService] },
 * { module: OrdersModule, services: [ChannelService, OrderService, OrderItemService] }
 * ];

export { CUSTOM_MODULES };

 */

import { TrainingModule } from "./training/training.module";
import { TrainingSettingService } from "./training/setting/setting.service";
import { SaleOrderService } from "./training/sale_orders/sale_order.service";
import { SaleOrderItemService } from "./training/sale_order_items/sale_order_item.service";

const CUSTOM_MODULES = [
  {
    module: TrainingModule,
    services: [TrainingSettingService, SaleOrderService, SaleOrderItemService],
  },
];

export { CUSTOM_MODULES };
