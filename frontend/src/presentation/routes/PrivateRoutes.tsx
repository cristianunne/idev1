
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../hooks/hooks";



const PrivateRoutes = ({ redirectPath = "/login" }) => {


    //const user = useAppSelector((state) => state.auth.user);
    const { user, isAuthenticated, authChecked } = useAppSelector(
    state => state.auth)

    if (!authChecked) return null

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    //if (!user) return <Navigate to="/login" replace />;

    // Renderiza las rutas hijas a través del Outlet
    return <Outlet />;
}

export default PrivateRoutes;