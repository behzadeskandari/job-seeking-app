import { User } from "./user.model";
import { Candidate } from "./candidate.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface PersonalityTestResult extends IBaseEntity {
    userId: string;
    user: User;
    submissionDate: string;
    opennessScore: number | null;
    conscientiousnessScore: number | null;
    extraversionScore: number | null;
    agreeablenessScore: number | null;
    neuroticismScore: number | null;
    interpretation: string;
    candidates: Candidate[];
}
