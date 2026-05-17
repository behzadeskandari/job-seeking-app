import { User } from "./user.model";
import { City } from "./city.model";
import { JobCategory } from "./jobCategory.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface CandidateJobPreferences extends IBaseEntity {
    userId: string;
    user: User;
    preferredJobType: string;
    preferredLocation: string;
    preferredIndustry: string;
    expectedSalary: number | null;
    preferredCityId: number;
    city: City;
    jobCategoryId: number | null;
    jobCategory: JobCategory | null;
    jobType: string;
    minSalary: number | null;
}
