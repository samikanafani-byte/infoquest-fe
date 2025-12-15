import type { BaseEvent } from "./baseEvent";

export interface ConnectedEvent extends BaseEvent {
    event_type: "connected";
    data?: undefined;
}