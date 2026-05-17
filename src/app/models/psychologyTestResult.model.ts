import { User } from "./user.model";
import { PsychologyTest } from "./psychologyTest.model";
import { Candidate } from "./candidate.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface PsychologyTestResult extends IBaseEntity {
    userId: string;
    user: User;
    psychologyTestId: number;
    psychologyTest: PsychologyTest;
    totalScore: number;
    interpretation: string;
    submissionDate: string;
    resultData: string;
    dateTaken: string | null;
    candidates: Candidate[];
}
