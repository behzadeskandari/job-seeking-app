import { Job } from "./job.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
import { Province } from "./province.model";
export interface City  extends IBaseEntity{
    label: string;
    provinceId: number;
    province: Province;
    value: string;
    jobs: Job[];
}
