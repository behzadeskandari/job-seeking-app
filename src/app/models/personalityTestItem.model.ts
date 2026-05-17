import { PersonalityTrait } from "./personalityTrait.model";
import { PersonalityTestResponse } from "./personalityTestResponse.model";
import { JobTestAssignment } from "./jobTestAssignment.model";
import { IBaseEntity } from "@app/models/baseEntity.model";

export interface PersonalityTestItem extends IBaseEntity {
    personalityTraitId: number;
    personalityTrait: PersonalityTrait;
    itemText: string;
    scoringDirection: number;
    name: string;
    description: string;
    personalityTestResponses: PersonalityTestResponse[];
    jobTestAssignments: JobTestAssignment[];
}
