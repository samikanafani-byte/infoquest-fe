import { create } from 'zustand'
import type { StartProjectResponse } from '../../../@types/project'
export type NewProjectState = {
    modes: string[]
    selectedMode: string
    loading: boolean
    ///The input content for the agent mode
    content: string | undefined 
    error: string | null
    projectResponse: StartProjectResponse | undefined
}

type NewProjectActions = {
    setMode: (mode: string) => void
    setLoading: (loading: boolean) => void
    setContent: (content: string) => void
    setError: (error: string | null) => void
    setProjectResponse: (response: StartProjectResponse) => void
}
const intialState: NewProjectState = {
    modes: ['Agent', 'Editor'],
    selectedMode: 'Agent',
    loading: false,
    content: undefined,
    error: null,
    projectResponse: undefined,
}

export const useNewProjectStore = create<NewProjectState & NewProjectActions>((set) => ({
    ...intialState,
    setMode: (mode: string) => set(() => ({ selectedMode: mode })),
    setLoading: (loading: boolean) => set(() => ({ loading })),
    setContent: (content: string) => set(() => ({ content })),
    setError: (error: string | null) => set(() => ({ error })),
    setProjectResponse: (response: StartProjectResponse) =>
        set(() => ({ projectResponse: response })),
}))
