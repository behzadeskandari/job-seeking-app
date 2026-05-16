import { JobLevel } from "@app/enums/jobLevel.enum";
import { IBaseEntity } from "./baseEntity.model";
import { JobType } from "@app/enums/jobType.enum";

export interface Feature extends IBaseEntity {
    Title: string;
    Description: string;
    IconName: string;
    Language: string;
    IsActive: string;
    Job: Job[];
}

export interface Job extends IBaseEntity {
    Title: string;
    Level: JobLevel;
    IsProirity: string;
    JobType: JobType;
    JobDescription: string;
    JobRequirment: string;
}
