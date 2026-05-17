import { MBTIResult } from "./mbtiResult.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface MBTIQuestion extends IBaseEntity {
    questionText: string;
    category: string;
    mBTIResultId: number | null;
    mBTIResult: MBTIResult;
}

export interface AnswerOptionMBTI {
  questionId: number;
  score: number;
}
export interface QuestionMBTI {
  id: number;
  questionText: string;
  answers: AnswerOptionMBTI[];
}
export interface SubmitPayloadMBTI {
  testId: number;
  customerId?: string;
  answers: AnswerOptionMBTI[];
}
