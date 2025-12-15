import type { RankedExpert } from "../rankedExpert";
import type { BaseEvent } from "./baseEvent";

export interface ExpertRankedEvent extends BaseEvent {
    event_type: "expert_ranked"; // Discriminator
    data: RankedExpert;
}


