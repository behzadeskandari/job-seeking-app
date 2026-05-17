
import { CompanySize } from "@enums/companySize.enum";
import { User } from "./user.model";
import { Job } from "./job.model";
// import { Advertisement } from "./advertisment.model";
import { CompanyBenefit } from "./companyBenefit.model";
import { City } from "./city.model";
import { IBaseEntity } from "@app/models/baseEntity.model";



export interface SocialMedia {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
}

export interface Company extends IBaseEntity {
    name: string;
    size: CompanySize;
    logo: string;
    description: string;
    industry: string;
    location: string;
    website: string;
    foundedDate: string;
    isVerified: boolean;
    contactEmail: string;
    contactPhone: string;
    userId: string;
    user: User;
    jobs: Job[];
    // advertisements: Advertisement[];
    benefits: CompanyBenefit[];
    industryId: number;
    cityId: number;
    city: City;
    rating: number;
    logoUrl: string;
}

