
import type { Company } from "./company"
import type { DetailedBriefDecoding } from "./detailedBriefDecoding"


export type SearchStream = {
    stream_id: string
    stream_name: string
    stream_rationale: string
    stream_summary: string
    screening_questions: string
    detailed_brief_decoding: DetailedBriefDecoding
    companies: Company[]
}