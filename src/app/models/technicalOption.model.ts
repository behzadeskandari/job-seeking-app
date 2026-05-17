import { IBaseEntity } from "@app/models/baseEntity.model";
import { Job } from "./job.model";

export interface TechnicalOption extends IBaseEntity {
    label: string;
    value: string;
    jobs: Job[];
}
