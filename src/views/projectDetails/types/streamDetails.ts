import type { GenericExpert } from "../../../@types/genericExpert";

export type StreamDetails = {
    stream_id?: string;
    stream_name?: string;
    session_id?: string;
    matching_companies_in_db?: string[];
    job_experts?: GenericExpert[];
    company_expert_map?: Map<string, GenericExpert[]>;
    
};

export function getTotalExperts(streamDetails: StreamDetails): number {
        let total = 0;
        streamDetails.company_expert_map?.forEach((experts) => {
            total += experts.length;
        });
        return total;
    }