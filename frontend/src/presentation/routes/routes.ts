import Login from "../pages/Login"
import type { RouteObject } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";
import { PanelLayout } from "../components/PanelLayout";
import { Dashboard } from "../pages/Dashboard";
import Services from "../pages/services/Services";



 const routes: RouteObject[] = [
    {
        path: "/Login",
        Component: Login
    },
    {
        path: "/",
        Component:  PrivateRoutes, // Protege todas las rutas dentro de DefaultLayout  {
                    
        children: [
            {
                 path: "/",
                 Component: PanelLayout,
                 children: [
                    {path: "", Component: Dashboard}
                   
                 ],
            },
            {
                 path: "/services",
                 Component: PanelLayout,
                 children: [
                    {path: "", Component: Services}
                   
                 ],
            },

        ]
    }

]

export default routes