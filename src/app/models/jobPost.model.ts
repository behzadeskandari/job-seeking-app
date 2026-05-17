import { User } from "./user.model";
import { Job } from "./job.model";
import { JobRequest } from "./jobRequest.model";
import { CompanyJobPreferences } from "./companyJobPreferences.model";
import { Skill } from "./skill.model";
import { City } from "./city.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface JobPost extends IBaseEntity {
    title: string;
    description: string;
    requirements: string;
    benefits: string;
    location: string;
    salary: number | null;
    staffId: string;
    staff: User;
    createdAt: string;
    expiresAt: string | null;
    jobId: number | null;
    job: Job | null;
    viewCount: number | null;
    applicationCount: number | null;
    datePublished: string | null;
    source: string;
    externalJobBoardId: string;
    syncStatus: string;
    lastSyncDate: string | null;
    jobRequests: JobRequest[];
    companyJobPreferences: CompanyJobPreferences[];
    skill: Skill[];
    minimumExperience: number;
    minimumEducationLevelId: number;
    cityId: number;
    city: City;
}
