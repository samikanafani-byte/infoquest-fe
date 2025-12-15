import type { Project } from "../../../@types/project";
import { create } from 'zustand'
import type { StreamDetails } from "../types/streamDetails";
import type { GenericExpert } from "../../../@types/genericExpert";

export type ProjectDetailsState = {
    sessionId: string | undefined;
    project?: Project | null;
    loading: boolean;
    streamLoading: boolean;
    error: string | null;
    streamError: string | null;
    isStreamConnected: boolean;
    streamDetails?: StreamDetails[] | null;
    
}

type ProjectDetailsActions = {
    setSessionId: (sessionId: string) => void;
    setProject: (project: Project | null) => void;
    setLoading: (loading: boolean) => void;
    setStreamLoading: (streamLoading: boolean) => void;
    setError: (error: string | null) => void;
    setStreamError: (streamError: string | null) => void;
    setIsStreamConnected: (isConnected: boolean) => void;
    reset: () => void;
}

const initialState: ProjectDetailsState = {
    sessionId: undefined,
    project: null,
    loading: false,
    streamLoading: false,
    error: null,
    streamError: null,
    isStreamConnected: false,
    streamDetails: null,
}


export const useProjectDetailsStore = create<ProjectDetailsState & ProjectDetailsActions>((set) => ({
    ...initialState,
    setSessionId: (sessionId: string) => set(() => ({ sessionId })),
setProject: (project: Project | null) => { 
        console.log("Setting project in store:", project);
        
        // 1. Update the 'project' field in the state
        set(() => ({ project }));
        
        if (!project) {
            // Also set streamDetails to empty if the project is null
            set(() => ({ streamDetails: [] })); 
            return;
        }

        // 2. Execute the decoding logic
        const streamDetails: StreamDetails[] = [];
        console.log("Decoding stream details from project:", project);

        for (const streamState of project?.stream_states || []) {
            const detail: StreamDetails = {
                stream_id: streamState.stream_id,
                session_id: project.session_id,
                matching_companies_in_db: streamState.matching_companies_in_db,
                company_expert_map: new Map<string, GenericExpert[]>(), // Initialize map here
            }

            // Construct the map with empty array values
            for (const company of streamState.matching_companies_in_db || []) {
                detail.company_expert_map!.set(company, []);
            }
            for(const expert of streamState.highly_relevant_job_function_experts || []){
                
                    const existingExperts = detail.company_expert_map?.get(expert.company_name) || [];
                    existingExperts.push({
                        expert_id: expert.expert_id,
                        job_function: expert.job_function,
                        company_name: expert.company_name,
                        relevance_justification: expert.relevance_justification,
                        category: "highly_relevant",
                    });
                    detail.company_expert_map?.set(expert.company_name, existingExperts);
                
            }
            //append the needs more info experts to the map
            for(const expert of streamState.needs_more_info_experts || []){
                
                    const existingExperts = detail.company_expert_map?.get(expert.company_name) || [];
                    existingExperts.push({
                        expert_id: expert.expert_id,
                        job_function: expert.job_function,
                        company_name: expert.company_name,
                        relevance_justification: expert.relevance_justification,
                        category: "needs_more_info",
                    });
                    detail.company_expert_map?.set(expert.company_name, existingExperts);
                
            }
            for(const expert of streamState.experts_state?.ranked_experts?.results || []){
                
                    const existingExperts = detail.company_expert_map?.get(expert.latest_company_name ?? "") || [];
                    existingExperts.push({
                        expert_id: expert.expert_id,
                        job_function: expert.latest_job_function,
                        company_name: expert.latest_company_name || "",
                        relevance_justification: expert.relevance_justification,
                        category: expert.category,
                        description: expert.user_comment,
                    });
                    detail.company_expert_map?.set(expert.latest_company_name ?? "", existingExperts);
             
            }
            streamDetails.push(detail);
        }

        console.log("Decoded stream details:", streamDetails);
        
        set(() => ({ streamDetails }));
    },
    setLoading: (loading: boolean) => set(() => ({ loading })),
    setStreamLoading: (streamLoading: boolean) => set(() => ({ streamLoading })),
    setError: (error: string | null) => set(() => ({ error })),
    setStreamError: (streamError: string | null) => set(() => ({ streamError })),
    setIsStreamConnected: (isConnected: boolean) => set(() => ({ isStreamConnected: isConnected })),
    reset: () => set(() => initialState),
}));