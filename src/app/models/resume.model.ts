import { User } from "./user.model";
import { Candidate } from "./candidate.model";
import { WorkExperience } from "./workExperience.model";
import { Education } from "./education.model";
import { Skill } from "./skill.model";
import { Language } from "./language.model";
import { Customer } from "./customer.model";
import { IBaseEntity } from "@app/models/baseEntity.model";
export interface Resume  extends IBaseEntity {
    userId: string;
    user: User;
    fullName: string;
    email: string;
    phone: string;
    address: string;
    profilePictureUrl: string;
    summary: string;
    createdAt: string;
    updatedAt: string;
    candidates: Candidate[];
    workExperiences: WorkExperience[];
    educations: Education[];
    skills: Skill[];
    languages: Language[];
    isPersisted: boolean;
    customer: Customer | null;
}
