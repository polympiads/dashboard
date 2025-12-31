import { createContext, JSX, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import config from "../../dashboard.config";

export type AuthenticatedUser = {
    isAuthenticated : true;

    username    : string;
    permissions : string[];
}
export type User = {
    isAuthenticated : false;
} | AuthenticatedUser;

export type LoginResult = { success: true } | { success: false, failureMsg: string };

export interface AuthContextType {
    user: User;

    getAuthenticatedUser: () => AuthenticatedUser;

    login:  (username: string, password: string) => Promise<LoginResult>;
    logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

type JWTPayload = {
    /* user information */
    wired: {
        username: string;

        is_active        : boolean;
        is_anonymous     : boolean;
        is_authenticated : boolean;
        is_staff         : boolean;
        is_superuser     : boolean;

        groups: {
            name: string;

            permissions: {
                name     : string;
                codename : string;
            }[];
        }[];
    };

    /* time until refresh is needed (active last time) */
    alt: number; 
    /* time until login is needed (refresh last time) */
    rlt: number;
};

const storageName = "auth:token";

const epochNanoseconds = () => {
    const ms = BigInt(Date.now()); 
    return ms * 1_000_000n;
};

const isPrimitive = (obj: any) => {
    return (obj !== Object(obj));
}
const deepEqual = (obj1: any, obj2: any) => {
    if(obj1 === obj2)
        return true;

    if(isPrimitive(obj1) && isPrimitive(obj2))
        return obj1 === obj2;

    if(Object.keys(obj1).length !== Object.keys(obj2).length)
        return false;

    for(let key in obj1)
    {
        if(!(key in obj2)) return false;
        if(!deepEqual(obj1[key], obj2[key])) return false;
    }

    return true;
}


export function AuthProvider ({ children }: { children: JSX.Element }) {
    function getUserFromToken (token: string | null): User | null {
        if (token === null) return null;
        const payload: JWTPayload = jwtDecode(token) as JWTPayload;
        
        const current_ns = epochNanoseconds();
        if (current_ns > payload.rlt) {
            localStorage.removeItem(storageName);
            return null;
        }

        return {
            isAuthenticated: true,

            username:    payload.wired.username,
            permissions: 
                payload.wired.groups
                    .flatMap(group => group.permissions)
                    .map(permission => permission.codename)
        };
    }

    const emptyUser: User = { isAuthenticated: false };
    const baseToken = localStorage.getItem(storageName);
    const baseUser  = getUserFromToken(baseToken);
    const [user, setUser] = useState<User>(baseUser === null ? emptyUser : baseUser);

    function clearToken () {
        localStorage.removeItem(storageName);
        setUser(emptyUser);
    }
    function setToken (token: string | null, store: boolean) {
        const newUser = getUserFromToken(token);
        const tarUser = newUser ?? emptyUser;
        if (!deepEqual(user, tarUser)) {
            setUser(newUser ?? emptyUser);
        }

        if (newUser === null || token === null) return false;
        
        if (store) {
            localStorage.setItem(storageName, token);
        }

        return true;
    }
    async function refreshToken () {
        const token = localStorage.getItem(storageName);
        if (token === null) return null;

        const payload: JWTPayload = jwtDecode(token) as JWTPayload;
        
        const current_ns = epochNanoseconds();
        if (current_ns > payload.rlt) {
            localStorage.removeItem(storageName);
            setToken(null, true);
            return null;
        }

        if (current_ns <= payload.alt - config.authConfig.timeToRefresh) {
            return token;
        }

        const response = await fetch(config.authConfig.refreshBackend, {
            method: "POST",
            headers: {
                "Refresh": token
            }
        })
        if (response.status !== 200) {
            localStorage.removeItem(storageName);
            setToken(null, true);
            return null;
        }

        const newPayload: { valid: boolean, token: string } = await response.json();
        if (!newPayload.valid) {
            localStorage.removeItem(storageName);
            setToken(null, true);
            return null;
        }

        if (!setToken(newPayload.token, true)) {
            return null;
        }

        return newPayload.token;
    }

    useEffect(() => { refreshToken() }, []);

    const context: AuthContextType = {
        user: user,

        getAuthenticatedUser: () => {
            if (user.isAuthenticated) return user;

            throw new Error("getAuthenticatedUser should only be called if the user is authenticated");
        },
        login: async (username, password) => {
            const response = await fetch(config.authConfig.acquireBackend, {
                method: "POST",
                headers: {
                    "Credentials": `${btoa(username)}.${btoa(password)}`
                }
            })
            if (response.status !== 200) {
                return {
                    success: false,
                    failureMsg: "Unexpected error."
                }
            }
            
            const {valid, token}: { valid: boolean, token: string } = await response.json();
            if (!valid) {
                return {
                    success: false,
                    failureMsg: "Invalid username or password"
                };
            }

            if (!setToken(token, true)) {
                return {
                    success: false,
                    failureMsg: "Unexpected storage error."
                }
            }

            return { success: true };
        },
        logout: async () => {
            clearToken();
        }
    };

    return <AuthContext.Provider value={context}>
        {children}
    </AuthContext.Provider>
} 
