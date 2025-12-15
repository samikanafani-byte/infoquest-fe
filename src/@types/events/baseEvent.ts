export interface BaseEvent {
    session_id: string;
    stream_id: string;
    message: string;
    timestamp?: string;
}

