import { Company } from './company.model';
import { JobLevel } from "@enums/jobLevel.enum";
import { JobLocationType, JobType } from "@enums/jobType.enum";
import { City } from "./city.model";
import { Feature } from "./feature.model";
import { TechnicalOption } from "./technicalOption.model";
import { Order } from "./order.model";
import { JobCategory } from "./jobCategory.model";
import { JobApplication } from "./jobApplication.model";
import { Candidate } from "./candidate.model";
import { JobPost } from "./jobPost.model";
import { JobOfferStatus } from '@app/enums/jobOfferStatus.enum';
import { WorkExperience } from './workExperience.model';
import { IBaseEntity } from './baseEntity.model';



export interface Job extends IBaseEntity {
  title: string;
  level: JobLevel;
  companyId: number;
  company: Company;
  isProirity: boolean;
  jobType: JobType;
  jobDescription: string | null;
  jobRequirment: string | null;
  cityId: number | null;
  cities: City | null;
  featuresId: number | null;
  features: Feature | null;
  technicalOptionsId: number | null;
  technicalOptions: TechnicalOption | null;
  orderId: number | null;
  order: Order | null;
  jobCategoryId: number;
  jobCategories: JobCategory;
  jobApplications: JobApplication[];
  candidates: Candidate[];
  jobPosts: JobPost[];
  status: JobOfferStatus;
  jobTypeLocation: JobLocationType;
}

export interface CreateJob extends IBaseEntity {
  title: string;
  level: JobLevel;
  companyId: number;
  isProirity: boolean;
  jobType: JobType;
  jobDescription: string | null;
  jobRequirment: string | null;
  cityId: number | null;
  featuresId: string | null;
  technicalOptionsId: number ;
  orderId: number | null;
  jobCategoryId: number;
  jobTitle?: string;
  jobLocation?: string;
}

    export interface SearchJobsQueryDto
    {
        technicalOptions: number,
        jobCategory:number,
        city: number,
        province: number,
        PageNumber: number,
        PageSize: number
    }
/**
 *
export enum JobStatus {
  DRAFT = 'Draft',
  PUBLISHED = 'Published',
  CLOSED = 'Closed',
  ARCHIVED = 'Archived',
  REJECTED = 'Rejected',
  PENDING = 'Pending Approval'
}

export enum ExperienceLevel {
  ENTRY_LEVEL = 'Entry Level',
  MID_LEVEL = 'Mid Level',
  SENIOR_LEVEL = 'Senior Level',
  EXECUTIVE = 'Executive'
}

export interface Location {
  type: 'remote' | 'on-site' | 'hybrid';
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
}

export interface SalaryRange {
  min?: number;
  max?: number;
  currency?: string;
  isPublic: boolean;
  paymentPeriod?: 'hourly' | 'weekly' | 'monthly' | 'yearly';
}

export interface JobApplication {
  id: number;
  candidateId: number;
  candidateName: string;
  email: string;
  phone?: string;
  resumeUrl: string;
  coverLetter?: string;
  status: 'applied' | 'reviewed' | 'interviewed' | 'offered' | 'hired' | 'rejected';
  appliedAt: Date | string;
  updatedAt: Date | string;
  notes?: string;
}

export interface JobSkill {
  id: number;
  name: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  isRequired: boolean;
}
 *  **/
export interface JobBenefit {
  id: number;
  name: string;
  description?: string;
  icon?: string;
}

export interface JobQuestion {
  id: number;
  question: string;
  isRequired: boolean;
  type: 'text' | 'multiple_choice' | 'single_choice' | 'file_upload';
  options?: string[];
}

export interface JobListResponse {
  data: Job[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}


export interface JobFilterParams {
  status?: JobOfferStatus | JobOfferStatus[];
  jobType?: JobType | JobType[];
  companyId?: number;
  search?: string;
  location?: string;
  experienceLevel?: WorkExperience | WorkExperience[];
  isRemote?: boolean;
  isFeatured?: boolean;
  isUrgent?: boolean;
  minSalary?: number;
  maxSalary?: number;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
