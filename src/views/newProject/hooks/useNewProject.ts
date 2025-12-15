
import useSWRMutation from 'swr/mutation'
import endpointConfig from '../../../configs/endpoint.config'
import { createProject } from '../../../services/ProjectService'
import { useNewProjectStore } from '../store/newProjectStore'


export const useNewProject = () => {
    const setLoading = useNewProjectStore((state) => state.setLoading)
    const setMode = useNewProjectStore((state) => state.setMode)
    const setError = useNewProjectStore((state) => state.setError)
    const setProjectResponse = useNewProjectStore((state) => state.setProjectResponse)
    const setContent = useNewProjectStore((state) => state.setContent)
    const content = useNewProjectStore((state) => state.content)
    const loading = useNewProjectStore((state) => state.loading)
    const selectedMode = useNewProjectStore((state) => state.selectedMode)
    const projectResponse = useNewProjectStore((state) => state.projectResponse)
    
    
    const { trigger: startNewProject, isMutating: isStartingNewProject } = useSWRMutation(
        `${endpointConfig.project}`,
        async ()=>{
    
            setLoading(true)
            setError(null)
            if(!content){
                return
            }
            try {
                const projectResponse = await createProject(
                    content, 
                    //always skip benchmarking for now
                    true,
                )
                setProjectResponse(projectResponse)
                setLoading(false)
                return projectResponse
            }
            catch (error: any) {
                setLoading(false)
                setError(
                    error?.response?.data?.message ||
                    error?.message ||
                    'An unexpected error occurred while starting the project.',
                )
            }
        }
    )

    return {
        startNewProject,
        isStartingNewProject,
        loading,
        setMode,
        setContent,
        selectedMode,
        content,
        projectResponse
    }
}