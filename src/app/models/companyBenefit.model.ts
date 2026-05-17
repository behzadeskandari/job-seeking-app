import { Company } from "./company.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface CompanyBenefit extends IBaseEntity {
    companyId: number;
    company: Company;
    name: string;
    description: string;
}
