import { Resume } from "./resume.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface Education  extends IBaseEntity {
    resumeId: number;
    resume: Resume;
    degree: string;
    institution: string;
    field: string;
    startDate: string;
    endDate: string | null;
    description: string;
}
