import { PsychologyTest } from "./psychologyTest.model";
import { PsychologyTestResponse } from "./psychologyTestResponse.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface PsychologyTestQuestionDto extends IBaseEntity {
    psychologyTestId: number;
    psychologyTest: PsychologyTest;
    questionText: string;
    questionType: string;
    correctAnswer: string;
    scoringWeight: number | null;
    psychologyTestResponses: PsychologyTestResponse[];
}

export interface PsychologyTestQuestion {
  id: number;
  questionText: string;
  correctAnswer: string;
  questionType: string;
  answerOptions: AnswerOptionPsychologyTest[];
}
export interface AnswerOptionPsychologyTest {
  value: number;
  label: string;
}

export interface AnswerPsychologyTest {
  questionId: number;
  score: number;
}

export interface SubmitRequestPsychologyTest {
  testId: number;
  customerId: string | undefined;
  answers: AnswerPsychologyTest[];
}
