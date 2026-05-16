import { IBaseEntity } from "./baseEntity.model";

export interface TermsOfService extends IBaseEntity {
    Version: string;
    LastUpdated: string;
    IsActive: string;
    language: string;
    section: TermsSection[];
}


export interface TermsSection extends IBaseEntity {
    Title: string;
    Content: string;
    IsActive: string;
    TermsOfServiceId: string;
    TermsOfService: TermsOfService[];
}
