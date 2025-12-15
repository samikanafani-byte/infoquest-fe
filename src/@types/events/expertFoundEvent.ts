import type { GenericExpert } from "../genericExpert";
import type { BaseEvent } from "./baseEvent";

export interface ExpertFoundEvent extends BaseEvent {
    event_type: "expert_found";
    data: GenericExpert;
}


