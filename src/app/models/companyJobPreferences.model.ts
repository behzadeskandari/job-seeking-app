import { JobPost } from "./jobPost.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface CompanyJobPreferences extends IBaseEntity {
    jobPostId: number;
    jobPost: JobPost;
    preferredSkills: string;
    preferredEducationLevel: string;
    preferredExperienceLevel: string;
}
