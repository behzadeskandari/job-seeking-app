import { PsychologyTestQuestion } from "./psychologyTestQuestion.model";
import { PsychologyTestResponse } from "./psychologyTestResponse.model";
import { PsychologyTestResult } from "./psychologyTestResult.model";
import { JobTestAssignment } from "./jobTestAssignment.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface PsychologyTest  extends IBaseEntity {
    name: string;
    description: string;
    userId: number;
    psychologyTestQuestions: PsychologyTestQuestion[] | null;
    psychologyTestResponses: PsychologyTestResponse[] | null;
    psychologyTestResults: PsychologyTestResult[] | null;
    jobTestAssignments: JobTestAssignment[] | null;
}
