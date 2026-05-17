import { City } from "./city.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface Province extends IBaseEntity {
    label: string;
    value: string;
    cities: City[];
}
