import { createContext, JSX, useState } from "react";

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

export function AuthProvider ({ children }: { children: JSX.Element }) {
    const [user, setUser] = useState<User>({
        isAuthenticated: false
    });

    const context: AuthContextType = {
        user: user,

        getAuthenticatedUser: () => {
            if (user.isAuthenticated) return user;

            throw new Error("getAuthenticatedUser should only be called if the user is authenticated");
        },
        login: async (username, password) => {
            if (username === "user" && password == "password") {
                setUser({
                    isAuthenticated: true,

                    username: "user",
                    permissions: [ "admin.dashboard" ]
                });

                return { success: true };
            }

            return {
                success: false,
                failureMsg: "Invalid username or password"
            };
        },
        logout: async () => {
            setUser({ isAuthenticated: false });
        }
    };

    return <AuthContext.Provider value={context}>
        {children}
    </AuthContext.Provider>
} 
