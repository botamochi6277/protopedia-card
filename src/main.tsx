import * as React from "react";
import { createRoot } from "react-dom/client";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";

import App from "./App.tsx";
import { LangProvider } from "./i18n";
import theme from "./theme";

const rootElement = document.querySelector("#root");

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <ThemeProvider theme={theme}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        <LangProvider>
          <App />
        </LangProvider>
      </ThemeProvider>
    </React.StrictMode>,
  );
}
