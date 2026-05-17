import { User } from "./user.model";
import { JobPost } from "./jobPost.model";
import { JobRequestStatus } from "@enums/jobRequestStatus.enum";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface JobRequest extends IBaseEntity {
    userId: string;
    user: User;
    jobPostId: number;
    jobPost: JobPost;
    coverLetter: string;
    resumeUrl: string;
    status: JobRequestStatus;
}
