import type { BaseEvent } from "./baseEvent";

export interface CompanyFoundEvent extends BaseEvent{
    event_type: "company_found"; 
    data: {
        company_name: string;
    }
}
