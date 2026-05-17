import { Resume } from "./resume.model";
import { Job } from "./job.model";
import { User } from "./user.model";
import { Skill } from "./skill.model";
import { PsychologyTestResult } from "./psychologyTestResult.model";
import { PersonalityTestResult } from "./personalityTestResult.model";
import { CandidateJobPreferences } from "./candidatePreferemce.model";
import { City } from "./city.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface Candidate extends IBaseEntity {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    coverLetter: string;
    resumeUrl: string;
    lastAppliedDate: string | null;
    resumeId: number | null;
    resume: Resume | null;
    jobId: number | null;
    job: Job | null;
    userId: string;
    user: User;
    skill: Skill[];
    psychologyTestResultsId: number | null;
    psychologyTestResult: PsychologyTestResult;
    personalityTestResultsId: number | null;
    personalityTestResult: PersonalityTestResult;
    candidateJobPreferencesId: number;
    candidateJobPreferences: CandidateJobPreferences;
    mBTIType: string | null;
    yearsOfExperience: number;
    educationLevelId: number;
    cityId: number;
    city: City;
}
/*
export enum CandidateStatus  {
  New = 'New',
  Contacted = 'Contacted',
  Interviewing = 'Interviewing',
  Hired = 'Hired',
  Rejected = 'Rejected',
  OnHold = 'On Hold'
}

export interface CandidateFilter extends IBaseEntity {
  searchTerm?: string;
  status?: string;
  skills?: string[];
  minExperience?: number;
  maxExperience?: number;
  location?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface CandidateNote extends IBaseEntity {
  candidateId: string;
  content: string;
  createdBy: string;
}

export interface CandidateDocument extends IBaseEntity {
  candidateId: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: Date;
}
*/
