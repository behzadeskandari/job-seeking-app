import { Job } from "./job.model";
import { Candidate } from "./candidate.model";
// import { SubmissionDetails } from "./submissionDetails.model";
// import { InterviewDetail } from "./interviewDetail.model";
// import { OfferDetails } from "./offerDetails.model";
// import { RejectionDetails } from "./rejectionDetails.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface JobApplication extends IBaseEntity {
    jobId: number;
    job: Job;
    candidateId: number;
    candidate: Candidate;
    applicationDate: string;
    resumeFileName: string;
    resumeFileUrl: string;
    coverLetter: string;
    status: string;
    // submissionDetails: SubmissionDetails;
    notes: string;
    // interviewDetails: InterviewDetail[];
    // offerDetails: OfferDetails;
    // rejectionDetails: RejectionDetails;
}
