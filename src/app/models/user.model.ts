// import { Advertisement } from "./advertisment.model";
import { Candidate } from "./candidate.model";
import { JobPost } from "./jobPost.model";
import { JobRequest } from "./jobRequest.model";
import { Job } from "./job.model";
import { MBTIResult } from "./mbtiResult.model";
import { Order } from "./order.model";
import { Resume } from "./resume.model";
import { PsychologyTestResponse } from "./psychologyTestResponse.model";
import { PsychologyTestResult } from "./psychologyTestResult.model";
import { PersonalityTestResponse } from "./personalityTestResponse.model";
import { PersonalityTestResult } from "./personalityTestResult.model";
import { IdentityUser } from "./identityUser.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface User extends IBaseEntity {
    firstName: string;
    lastName: string;
    email: string | null;
    password: string;
    pictureUrl: string;
    role: string;
    refreshToken: string;
    refreshTokenExpiryTime: string;
    // advertisements: Advertisement[];
    candidates: Candidate[];
    jobPosts: JobPost[];
    jobRequests: JobRequest[];
    jobs: Job[];
    mBTIResult: MBTIResult;
    orders: Order[];
    // payments: Payment[];
    resumes: Resume[];
    psychologyTestResponses: PsychologyTestResponse[];
    psychologyTestResults: PsychologyTestResult[];
    personalityTestResponses: PersonalityTestResponse[];
    personalityTestResults: PersonalityTestResult[];
    redirectUrl: string;
}


export enum UserRole {
    ADMIN = 'Admin',
    JOBSEEKER = 'JobSeeker',
    STAFF = 'Staff',
    EMPLOYER = 'Employer',
}
