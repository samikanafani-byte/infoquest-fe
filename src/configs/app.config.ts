export type AppConfig = {
    apiPrefix: string
    aiPrefix: string
    authenticatedEntryPath: string
    unAuthenticatedEntryPath: string
    locale: string
    accessTokenPersistStrategy: 'localStorage' | 'sessionStorage' | 'cookies'
    
}

const appConfig: AppConfig = {
    apiPrefix: 'http://localhost:8300',
    aiPrefix: 'http://localhost:8200',
    authenticatedEntryPath: '/dashboards/ecommerce',
    unAuthenticatedEntryPath: '/sign-in',
    locale: 'en',
    accessTokenPersistStrategy: 'localStorage',
}

export default appConfig
