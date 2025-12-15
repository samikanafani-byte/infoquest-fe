import type { GenericExpert } from "../genericExpert";
import type { BaseEvent } from "./baseEvent";

export interface ExpertNeedsInfoEvent extends BaseEvent {
    event_type: "expert_needs_info";
    data: GenericExpert;
}


