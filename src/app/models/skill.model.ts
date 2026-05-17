import { Resume } from "./resume.model";
import { JobPost } from "./jobPost.model";
import { Candidate } from "./candidate.model";
import { ProficiencyLevelEnum } from "@enums/proficiencyLevelEnum.enum";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface Skill extends IBaseEntity {
    resumeId: number;
    resume: Resume;
    jobPostId: number;
    jobPosts: JobPost;
    candidateId: number;
    candidates: Candidate;
    name: string;
    proficiencyLevel: ProficiencyLevelEnum;
}
