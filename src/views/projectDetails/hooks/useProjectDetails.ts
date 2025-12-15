import { useProjectDetailsStore } from "../store/ProjectDetailsStore";
import useSWRMutation from 'swr/mutation'
import endpointConfig from '../../../configs/endpoint.config'
import { getProjectDetails } from "../../../services/ProjectService";
import { useProjectStream } from "./useProjectStream";
import appConfig from "../../../configs/app.config";

export const useProjectDetails = (providedSession: string) => {
    const setLoading = useProjectDetailsStore((state) => state.setLoading);
    const setProject = useProjectDetailsStore((state) => state.setProject);
    const setError = useProjectDetailsStore((state) => state.setError);
    const setSessionId = useProjectDetailsStore((state) => state.setSessionId);
    const streamDetails = useProjectDetailsStore((state) => state.streamDetails);
    const project = useProjectDetailsStore((state) => state.project);
    const loading = useProjectDetailsStore((state) => state.loading);
    const error = useProjectDetailsStore((state) => state.error);
    
    

    // Determine stream URL from project or API response
    const streamUrl =`${appConfig.aiPrefix}/projects/stream/${providedSession}`;

    // Use the stream hook
    const { data, error: streamError, isConnected  } = useProjectStream(streamUrl);

    const { trigger: fetchProjectDetails, isMutating: isFetchingProjectDetails } = useSWRMutation(
    `${endpointConfig.project}`, // Static key: SWR knows the mutation exists
    async (key: string, { arg: sessionId }: { arg: string }) => { // sessionId is passed as `arg`
        console.log("Fetching project details for session ID:", sessionId); 
        if (!sessionId) {
            return;
        }        
        setLoading(true);
        setError(null);
        try {
            const projectDetails = await getProjectDetails(sessionId); // Use the passed sessionId
            console.log("Fetched project details:", projectDetails);
            setProject(projectDetails);
            setLoading(false);
            return projectDetails;
        } catch (error: any) {
            console.error("Error fetching project details:", error);
            setError(error.message || "An error occurred while fetching project details.");
            setLoading(false);
        }
    }
);

    return {
        fetchProjectDetails,
        setSessionId,
        isFetchingProjectDetails,
        project,
        loading,
        error,
        streamError,
        isConnected,
        streamDetails,
    };
}