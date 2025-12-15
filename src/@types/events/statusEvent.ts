import type { BaseEvent } from "./baseEvent";

export interface StatusEvent extends BaseEvent {
    event_type: "complete" | "error" | "stage_change" | "update" | string; // Other types
    data?: any;
}