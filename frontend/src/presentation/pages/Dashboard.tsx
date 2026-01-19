import { Box, Text } from "@chakra-ui/react";



import { PanelLayout } from "../components/PanelLayout";
import { ContentLayout } from "../components/ContentLayout";

export const Dashboard = () => {
  return (
    <>
          <ContentLayout>

              <Text fontSize="2xl" fontWeight="bold">
                  Bienvenido al Dashboard
              </Text>
              <Text mt={2}>
                  Aquí va el contenido dinámico que cambia según la ruta.
              </Text>

          </ContentLayout>


    </>

  );
};
