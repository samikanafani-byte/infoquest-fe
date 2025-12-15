export type UserComment = {
    user_comment: string
    timestamp: number
}

export type RankedExpert  = {
    expert_id: number
    category: string
    relevance_justification: string
    user_comment: string
    latest_job_function: string
    latest_company_name?: string
    user_comments?: UserComment[]
}
export type RankedExperts ={
    results: RankedExpert[] | undefined
}