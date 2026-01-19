import Login from "../pages/Login"
import type { RouteObject } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";
import { PanelLayout } from "../components/PanelLayout";
import { Dashboard } from "../pages/Dashboard";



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
            }

        ]
    }

]

export default routes