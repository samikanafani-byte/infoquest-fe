import type { ConnectedEvent } from "./connectedEvent";
import type { DisconnectedEvent } from "./disconnectEvent";
import type { ExpertRankedEvent } from "./expertRankedEvent";
import type { StatusEvent } from "./statusEvent";

export type StreamEvent = 
    | ExpertRankedEvent
    | DisconnectedEvent
    | ConnectedEvent
    | StatusEvent;

// Define the callback function signature
export type StreamEventHandler = (event: StreamEvent) => void;