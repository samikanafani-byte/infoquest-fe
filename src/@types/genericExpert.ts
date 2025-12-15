export type GenericExpert = {
    expert_id: number;
    job_function?: string;
    company_name: string;
    relevance_justification?: string;
    description?: string | null;
    category: string;
}
export function categoryToLabel(category: string): string {
    switch (category) {
        case "highly_relevant":
            return "Highly Relevant";
        case "needs_more_info":
            return "Needs More Info";
        default:
            return "Definitely Not Relevant";
    }
}