import { PersonalityTestItem } from "./personalityTestItem.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface PersonalityTrait  extends IBaseEntity{
    name: string;
    description: string;
    personalityTestItems: PersonalityTestItem[];
}
