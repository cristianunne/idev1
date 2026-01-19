import { Box, Flex } from "@chakra-ui/react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

import { Outlet } from "react-router-dom";


interface PanelLayoutProps {}

export const PanelLayout: React.FC<PanelLayoutProps> =() => {
  return (
    <>
     <Navbar />
      <Flex flex={1}
        paddingLeft={0}
        paddingRight={25}
        gap={5}
        alignItems={'stretch'}
      >
      
        <Sidebar />

        <Box flex={1} bg="bgcontent.bg" p={4}>
          <Outlet />
        </Box>
  
    </Flex>
    </>
   
  );
};
