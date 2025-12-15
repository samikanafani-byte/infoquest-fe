// hooks/useSSE.ts
import { useState, useEffect, useCallback, useRef } from 'react';

// Define the structure of the returned hook value
interface SSEHook<TData> {
  data: TData | null;
  error: string | null;
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
}


// const EVENT_NAMES = [
//     "connected",
//     "parsing_started",
//     "parsing_completed",
//     "discovery_started",
//     "keywords_checkpoint",
//     "company_found",
//     "discovery_completed",
//     "company_vetting_started",
//     "company_completed",
//     "expert_needs_info",
//     "expert_vetting_started",
//     "expert_found",
//     "expert_ranked",
//     "experts_batch_completed",
//     "sourcing_completed",
//     "session_completed"
// ];
export const useProjectStream = <TData = unknown>(url: string): SSEHook<TData> => {
  // Store received data (generic type TData)
  const [data, setData] = useState<TData | null>(null);
  
  // Store error state (connection failures, parsing errors, etc.)
  const [error, setError] = useState<string | null>(null);
  
  // Connection status
  const [isConnected, setIsConnected] = useState<boolean>(false);
  
  // EventSource object reference - explicitly typed as EventSource
  const eventSourceRef = useRef<EventSource | null>(null);
  
  // Reconnection timer reference - explicitly typed as NodeJS.Timeout (for Node environments) 
  // or number (for browser's window.setTimeout return type)
  const reconnectTimeoutRef = useRef<number | null>(null);

  // Disconnect function - defined here to be used in connect and cleanup
  const disconnect = useCallback((): void => {
    // Cancel reconnection timer if running
    console.log('Disconnecting SSE connection');
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    
    // Close EventSource connection
    if (eventSourceRef.current) {
      eventSourceRef.current.close(); 
      eventSourceRef.current = null; 
    }
    
    setIsConnected(false); // Update connection status
  }, []); // No dependencies

  // SSE connection function
  const connect = useCallback((): void => {
    try {
      // Close existing connection if present
      disconnect(); // Use the consolidated disconnect function

      // Create new EventSource object
      console.log('Attempting to connect to SSE at URL:', url);
      const eventSource: EventSource = new EventSource(url);
      eventSourceRef.current = eventSource;

      // Event handler for successful connection
      eventSource.onopen = (): void => {
        console.log('SSE connection opened');
        setIsConnected(true); 
        setError(null); 
      };
      

      // Event handler for message reception - event is typed as MessageEvent

      console.log("adding custom listener");
      eventSource.addEventListener('connected', (event: MessageEvent) => {
        console.log('Custom message event received:', event.data);
      });

      eventSource.addEventListener('parsing_completed', (event: MessageEvent) => {
        console.log('Custom message event received:', event.data);
      });
      eventSource.addEventListener('company_found', (event: MessageEvent) => {
        console.log('Custom message event received:', event.data);
      });

      // Event handler for errors
      eventSource.onerror = (event: Event): void => {
        console.error('SSE connection error:', event);
        setIsConnected(false); 
        
        // Attempt auto-reconnection if connection is completely closed (EventSource.CLOSED === 2)
        if (eventSourceRef.current?.readyState === EventSource.CLOSED) {
          setError('Connection lost. Attempting to reconnect...');
          
          // Store the timer ID (number)
          const timeoutId = setTimeout(() => {
            connect(); // Recursive call to retry connection
          }, 3000);
          reconnectTimeoutRef.current = timeoutId as unknown as number;
        } else {
            setError('Connection error occurred.');
        }
      };

    } catch (err) {
      // Handle EventSource object creation failure
      console.error('Error creating SSE connection:', err);
      // Type check for error handling
      const errorMessage = err instanceof Error ? err.message : 'Unknown error during connection creation';
      setError(`Connection creation error: ${errorMessage}`);
      setIsConnected(false);
    }
  }, [url, disconnect]); // Dependency on url and disconnect

  // Connect on mount, disconnect on unmount
  useEffect(() => {
    connect(); // Auto-connect when component mounts
    
    // cleanup function uses the memoized disconnect function
    return () => {
      disconnect();
    };
  }, [connect, disconnect]); // Dependencies ensure logic runs correctly

  // Return values and functions for external use
  return {
    data,        
    error,       
    isConnected, 
    connect,     
    disconnect   
  };
};