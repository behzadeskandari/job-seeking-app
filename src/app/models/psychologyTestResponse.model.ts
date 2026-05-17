import { User } from "./user.model";
import { PsychologyTest } from "./psychologyTest.model";
import { PsychologyTestQuestion } from "./psychologyTestQuestion.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface PsychologyTestResponse extends IBaseEntity {
    userId: string;
    user: User;
    psychologyTestId: number;
    psychologyTest: PsychologyTest;
    psychologyTestQuestionId: number;
    psychologyTestQuestion: PsychologyTestQuestion;
    response: string;
    score: number | null;
    submissionDate: string;
}
