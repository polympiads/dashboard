import { Config } from "./src/Config"

const config: Config = {
    authConfig: {
        acquireBackend: "http://localhost:8000/account/acquire/",
        refreshBackend: "http://localhost:8000/account/refresh/",

        timeToRefresh: 30 * 1000 * 1000 * 1000, /* 1 minute before ATL */
    }
};

export default config;
