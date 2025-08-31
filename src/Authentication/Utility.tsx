import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "./UseAuth";

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    // Show a loading state while checking authentication
    if (loading) {
        return <h2>Loading...</h2>;
    }

    // If the user is not logged in, redirect to the login page with a message and the current path
    if (!user) {
        return (
            <Navigate
                to={`/logIn?message=You must log in first&redirectTo=${location.pathname}`}
                replace
            />
        );
    }

    // If the user is logged in, render the protected content
    return <>{children}</>;
};

export default RequireAuth;