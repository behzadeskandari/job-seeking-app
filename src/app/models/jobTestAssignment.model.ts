import { Job } from "./job.model";
import { PsychologyTest } from "./psychologyTest.model";
import { PersonalityTestResult } from "./personalityTestResult.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface JobTestAssignment extends IBaseEntity{
    jobId: number | null;
    job: Job;
    psychologyTestId: number | null;
    psychologyTest: PsychologyTest;
    personalityTestId: number | null;
    personalityTest: PersonalityTestResult;
    isRequired: boolean;
}
