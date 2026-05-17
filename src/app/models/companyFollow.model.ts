import { Company } from "./company.model";
import { User } from "./user.model";
import { IBaseEntity } from "@core/models/baseEntity.model";

export interface CompanyFollow extends IBaseEntity{
    userId: string;
    companyId: number | null;
    company: Company | null;
    user: User;
    rating: number;
}