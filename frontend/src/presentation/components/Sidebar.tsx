import { Box, VStack, Button, HStack, Text, Icon, StackSeparator, Separator } from "@chakra-ui/react";
import { sidebarItems } from "./sidebar/SidebarItems";
import { SidebarLink } from "./sidebar/SidebarLink";




export const Sidebar = () => {
    return (
        <Box
            as="nav"
            w="250px"
            bg="bgsidebar.bg"
            color="white"
            h="calc(100vh - 60px)"
            pt={4}
            paddingLeft={1}
            fontSize={"medium"}
            fontFamily={'monospace'}
        >
            <VStack padding={1} align="stretch" px={2} gap={1} separator={<StackSeparator marginBottom={'15px !important'}/>}>
               
                {
                    sidebarItems.map((item, index) => {
                        const hasChildren = item.children?.length > 0;

                        return (

                            //debo crear el link
                            <Box id={item.label} marginBottom={'3'}>
                                <HStack
                                    gap={3}
                                    px={1}
                                    py={1}
                                    marginBottom={'2'}
                                    borderRadius={'md'}
                                    id="box-h"

                                >
                                    <Icon as={item.icon} boxSize={5} />
                                    <Text fontWeight={"bold"} fontFamily={'ui-monospace'} textTransform={'uppercase'}>{item.label}</Text>

                                </HStack>

                                {/* Renderizar hijos solo si existen */}
                                {hasChildren && (
                                    <VStack align="stretch" >
                                         {item.children.map((child) => (
                                            <SidebarLink
                                                label={child.label}
                                                path={child.path}

                                            />

                                        ))}

                                    </VStack>
                                )}
                            



                            </Box>

                        

                        )


                    }


                        
                    )
                }





            </VStack>
        </Box>
    );
};
