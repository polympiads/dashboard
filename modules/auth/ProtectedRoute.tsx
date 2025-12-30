import { JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "./useAuth";

export default function ProtectedRoute ({ children }: { children: JSX.Element }) {
    const authContext = useAuth();

    const location = useLocation();

    if (!authContext.user.isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />
    }

    return children;   
}
