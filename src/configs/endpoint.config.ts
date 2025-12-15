const backendEndpointConfig = {
    project: 'projects',
    startProject: 'projects/start',
}

const aiEndpointConfig = {
    stream: 'projects/stream',
}

const endpointConfig = {
    ...backendEndpointConfig,
    ...aiEndpointConfig,
}
export default endpointConfig
