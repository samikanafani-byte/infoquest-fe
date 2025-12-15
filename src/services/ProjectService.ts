import type { Project, StartProjectResponse } from "../@types/project";
import endpointConfig from "../configs/endpoint.config";
import ApiService from "./ApiService";

export async function createProject(project_brief: string, skip_benchmarking?: boolean):Promise<StartProjectResponse> {
    if(skip_benchmarking == null){
        skip_benchmarking = true
    }
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.startProject,
        method: 'post',
        data: {
            "request_email": project_brief,
            "skip_benchmarking": skip_benchmarking,
        }
    })
}
export async function getProjectDetails(sessionId: string):Promise<Project> {
    return ApiService.fetchDataWithAxios({
        url: `${endpointConfig.project}/${sessionId}`,
        method: 'get',
    })  
}