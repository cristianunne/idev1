
import { label, path } from 'framer-motion/client'
import type React from 'react'
import {FiHome, FiGrid} from 'react-icons/fi'



export interface SidebarItemChild {
    label: string,
    path: string
}

//defino una interfaz para estructurar e item
export interface SidebarItem {

    label: string,
    icon: React.ElementType,
    path?: string,
    children: SidebarItemChild[]

}

//los sidebar item tendrias un header que sera texto e icono y adentro tendria hijos que son lo senlaces





export const sidebarItems : SidebarItem[] = [

    { 
        label: "DASHBOARD",
        icon: FiHome,
        children: [{
            label: "Inicio",
            path: "/"

        }, 
        {
            label: 'otro',
            path: "/otro"
        }]
    },
    {
        label: "Servicios",
        icon: FiGrid,
        children: [{
             label: "Servicios",
            path: "/services"
        }]
    }

]


