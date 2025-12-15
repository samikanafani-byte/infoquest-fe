
import type { DetailedBriefDecoding } from "./detailedBriefDecoding"
import type { HighlyRelevantJobFunctionExpert } from "./highlyRelevantJobExpert"
import type { Keywords } from "./keywords"
import type { NeedsMoreInfoExpert } from "./needsMoreInfoExpert"
import type { RankedExperts } from "./rankedExpert"

export interface ExpertState{
    expert_state_id?: number
    needs_more_info_experts?: NeedsMoreInfoExpert[]
    highly_relevant_job_function_experts?: HighlyRelevantJobFunctionExpert[]
    project_decoding?: DetailedBriefDecoding
    keywords?: Keywords
    stream_summary?: string
    ranked_experts?: RankedExperts
}



