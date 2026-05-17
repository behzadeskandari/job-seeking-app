import { IBaseEntity } from "@app/models/baseEntity.model";
import { Resume } from "./resume.model";

export interface WorkExperience  extends IBaseEntity {
    resumeId: number;
    jobTitle: string;
    companyName: string;
    startDate: string;
    endDate: string | null;
    isCurrentJob: boolean;
    description: string;
    resume: Resume;
}
