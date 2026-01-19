import { createSystem, defaultConfig, defineConfig, mergeConfigs } from "@chakra-ui/react";
import type { SystemStyleObject } from "@chakra-ui/react";

const buttonVariantCustom: Record<string, SystemStyleObject> = {
  base: {
    borderRadius: "full",
    bg: "purple.500",
    color: "white",
    textTransform: "uppercase",
    _hover: {
      bg: "purple.600",
    },
  },
};

const customTheme = defineConfig({
  theme: {
    tokens: {
        colors: {
            purple: {
                50: { value: "#f3e8ff" },
                100: { value: "#e0c6ff" },
                200: { value: "#c599ff" },
                300: { value: "#a666ff" },
                400: { value: "#8740ff" },
                500: { value: "#6b00e0" },
                600: { value: "#5500b3" },
                700: { value: "#3f0080" },
                800: { value: "#2a0053" },
                900: { value: "#150026" },

                7000: { value: "#4000805b" },

            },
            gray: {
                900: { value: "#121212" },
                800: { value: "#1c1c1c" },
                700: { value: "#2c2c2c" },
            },
            backgradient: {
                purple: {value: "linear-gradient(90deg, #8740ff 0%, #5500b3 100%);"}
            },
            bgsidebar: {
                bg: {value: "#080b0e"}
            }, 
             bgcontent: {
                bg: {value: "#10151B"}
            }
        },

    },
    
    // Recipes para componentes
    recipes: {
      Button: {
       variants: {
          custom: buttonVariantCustom,
        }
      },
    },

    semanticTokens: {
      colors: {
        bodyBg: { value: "{colors.background.dark}" }, // usar dark como default
        bodyText: { value: "{colors.text.dark}" },
      },
    },
    
  },

});


// Combina con la configuración por defecto
const config = mergeConfigs(defaultConfig, customTheme);

// Crea el sistema final
const theme = createSystem(config);

export default theme;
