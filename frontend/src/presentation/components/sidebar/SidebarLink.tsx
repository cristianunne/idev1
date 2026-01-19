import React from 'react'
import type { SidebarItemChild } from './SidebarItems'
import { useLocation } from 'react-router-dom'
import { Link as RouterLink } from "react-router-dom";
import { HStack, Text } from '@chakra-ui/react';

export const SidebarLink: React.FC<SidebarItemChild> = ({ label, path }) => {

    const location = useLocation();
    const isActive = location.pathname === path;


    return (
        <RouterLink 
            key={path} 
            to={path} 
            style={{ textDecoration: "none" }}>
            <HStack
                gap={3}
                px={1}
                py={1}
                borderRadius={'md'}
                bg={isActive ? "purple.700" : "transparent"}
                 _hover={{ bg: "purple.7000" }}
                        >
                          <Text fontWeight={isActive ? "bold" : "normal"}>{label}</Text>

                </HStack>

        </RouterLink>
    )
}
