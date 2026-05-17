import { Resume } from "./resume.model";
import { ProficiencyLevelEnum } from "@enums/proficiencyLevelEnum.enum";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface Language extends IBaseEntity {
    resumeId: number;
    resume: Resume;
    name: string;
    proficiencyLevel: ProficiencyLevelEnum;
}
