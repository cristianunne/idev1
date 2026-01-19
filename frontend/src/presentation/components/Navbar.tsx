import { Box, HStack, Text } from "@chakra-ui/react";

export const Navbar = () => {
  return (
    <Box
      as="header"
      h="65px"
      bg="backgradient.purple"
      color="white"
      px={4}
      display="flex"
      alignItems="center"
      paddingLeft={25}
      paddingRight={25}
      justifyContent="space-between"
    >
      <Text fontWeight="bold">Mi Admin Panel</Text>
      <HStack padding={4}>
        <Text>Usuario</Text>
      </HStack>
   
    </Box>
  );
};
