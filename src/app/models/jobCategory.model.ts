import { IBaseEntity } from "@app/models/baseEntity.model";
import { Job } from "./job.model";

export interface JobCategory extends IBaseEntity{
    name: string;
    nameEn: string;
    slug: string;
    industry: string;
    value: string;
    jobs: Job[];
}
