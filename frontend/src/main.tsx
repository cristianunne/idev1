import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider, Theme } from "@chakra-ui/react";
import { Provider } from "react-redux";
import { store } from "./store/index.ts";






import App from './App.tsx'
import theme from './theme/index.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChakraProvider value={theme}>
      <Theme appearance="dark">
        <Provider store={store}>
         
            <App />
          

        </Provider>

      </Theme>
    </ChakraProvider>

  </StrictMode>,
)
