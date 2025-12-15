import type { InternalAxiosRequestConfig } from 'axios'

const AxiosRequestIntrceptorConfigCallback = (
    config: InternalAxiosRequestConfig,
) => {
    
    //TODO: to be used when we add the jwt authentication


    // if (storage === 'localStorage') {
    //     let accessToken = ''

    //     if (storage === 'localStorage') {
    //         accessToken = localStorage.getItem(TOKEN_NAME_IN_STORAGE) || ''
    //     }

    //     if (storage === 'sessionStorage') {
    //         accessToken = sessionStorage.getItem(TOKEN_NAME_IN_STORAGE) || ''
    //     }

    //     if (accessToken) {
    //         config.headers[REQUEST_HEADER_AUTH_KEY] =
    //             `${TOKEN_TYPE}${accessToken}`
    //     }
    // }

    return config
}

export default AxiosRequestIntrceptorConfigCallback
