import { User } from "./user.model";
import { MBTIQuestion } from "./mbtiQuestion.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface MBTIResult  extends IBaseEntity{
    name: string;
    type: string;
    description: string;
    result: string;
    userId: string | null;
    users: User | null;
    mBTIQuestions: MBTIQuestion[];
}
