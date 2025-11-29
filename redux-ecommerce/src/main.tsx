import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./constans/theme";
import UseQueryProvider from "./provider/UseQueryProvider";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";


import { Provider } from "react-redux";
import { store } from "./redux/store"; 

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <UseQueryProvider>
          <RouterProvider router={router} />
        </UseQueryProvider>
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
