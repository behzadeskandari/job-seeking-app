// import { PricingPlan } from "./pricingPlan.model";
import { User } from "./user.model";
import { Customer } from "./customer.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface Order  extends IBaseEntity {
    pricingPlanId: number;
    // pricingPlan: PricingPlan;
    userId: string | null;
    user: User | null;
    orderDate: string;
    totalAmount: number;
    status: string;
    customer: Customer;
}
