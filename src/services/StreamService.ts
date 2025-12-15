// StreamService.ts (No significant functional changes required, only type imports)

import type { StreamEvent, StreamEventHandler } from "../@types/events/streamEvent";
import appConfig from "../configs/app.config";



class StreamServiceManager {
    private eventSource: EventSource | null = null;
    
    private readonly eventName: string = 'message'; 

    public async connect(path: string, handler: StreamEventHandler): Promise<void> {
      console.log('StreamService: Connecting to stream at path:', path);
        return new Promise((resolve, reject) => {
            if (this.eventSource) {
                console.warn('StreamService already connected. Disconnecting old one...');
                this.disconnect();
            }
            const url = appConfig.aiPrefix + path;
            console.log('StreamService: Full URL:', url);
            this.eventSource = new EventSource(url);
            
            this.eventSource.onopen = () => {
                console.log('StreamService: Connection established.');
                resolve();
            };

            this.eventSource.onerror = (error) => {
                console.error('StreamService: Connection error.', error);
                this.disconnect();
                reject(new Error('SSE connection failed or closed.'));
            };
            this.eventSource.onmessage = (event) => {
              console.log('StreamService: Incoming event data:', event.data);
              try {
                // event.data: actual data sent by server (string format)
                // JSON.parse: convert string to JavaScript object
                const parsedData = JSON.parse(event.data);
                
                // setData(parsedData); // Store parsed data in state
              } catch (parseError) {
                // Handle JSON parsing failure
                console.error('Error parsing SSE data:', parseError);
                // setError('Data parsing error');
              }
            };
            

            // this.eventSource.addEventListener(this.eventName, this.handleIncomingEvent);
        });
    }

    // private handleIncomingEvent = (event: MessageEvent) => {
    //     if (!this.eventHandler) {
    //         console.warn('StreamService: Event received but no handler attached.');
    //         return;
    //     }
    //     console.log('StreamService: Incoming event data:', event.data);

    //     try {
    //         // The event is parsed here and type is asserted as the union type StreamEvent
    //         const data: StreamEvent = JSON.parse(event.data);
    //         this.eventHandler(data);
    //     } catch (error) {
    //         console.error('StreamService: Error parsing incoming JSON data:', error);
    //         // Fallback for parsing error
    //         this.eventHandler({ 
    //             event_type: 'error', 
    //             session_id: 'UNKNOWN',
    //             stream_id: 'UNKNOWN',
    //             message: `Parsing Error: ${event.data}`, 
    //             data: `Parsing Error: ${event.data}` 
    //         } as StreamEvent);
    //     }
    // }

    public disconnect(): void {
        if (this.eventSource) {
            console.log('StreamService: Disconnecting stream.');
            // this.eventSource.removeEventListener(this.eventName, this.handleIncomingEvent);
            this.eventSource.close();
        }
        this.eventSource = null;
    }
}

export const StreamService = new StreamServiceManager();