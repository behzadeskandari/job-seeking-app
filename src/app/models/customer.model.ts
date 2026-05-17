import { Order } from "./order.model";
// import { CustomerAddress } from "./customerAddress.model";
// import { SalesOrder } from "./salesOrder.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface Customer extends IBaseEntity {
    createdOn: string;
    updatedOn: string;
    firstName: string;
    lastName: string;
    userId: number;
    ordersId: number;
    orders: Order;
    // customerAddresses: CustomerAddress[];
    // salesOrders: SalesOrder[];
    customerType: string;
}
