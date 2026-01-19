import { Box, Flex } from "@chakra-ui/react";


interface ContentLayoutProps {
    children: React.ReactNode;
}

export const ContentLayout: React.FC<ContentLayoutProps> = ({ children }) => {
    return (
        <Box flex={1} bg="bgcontent.bg" p={4}>
            {children}
        </Box>
    );
};
