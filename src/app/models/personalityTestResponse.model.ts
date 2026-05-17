import { User } from "./user.model";
import { PersonalityTestItem } from "./personalityTestItem.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface PersonalityTestResponse extends IBaseEntity {
    userId: string;
    user: User;
    personalityTestItemId: number;
    personalityTestItem: PersonalityTestItem;
    response: number;
    submissionDate: string;
}
