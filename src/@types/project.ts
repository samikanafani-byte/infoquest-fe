import type { StreamState, StreamStatus } from "./streamState"

export type StartProjectRequest = {
    project_brief: string
    skip_benchmarking?: boolean
}

export type StartProjectResponse = {
    session_id: string
    status: string
    message: string
    stream_url: string
}
export type Project = {
    session_id: string
    project_name: string
    request_email?: string | undefined 
    brief_summary?: string | undefined
    status?: string | undefined
    stream_states?: StreamState[] | undefined  
}

export type ProjectStatus = {
    session_id: string
    project_name: string
    project_status: string
    streams_count: number
    streams: StreamStatus[]
    can_cancel: boolean
}