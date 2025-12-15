import type { BaseEvent } from "./baseEvent";

export interface DisconnectedEvent extends BaseEvent {
    event_type: "disconnected";
    data?: undefined;
}