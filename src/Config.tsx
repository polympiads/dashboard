
export interface Config {
    authConfig: {
        acquireBackend: string,
        refreshBackend: string,

        timeToRefresh: number
    }
};
