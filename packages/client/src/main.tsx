import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ThemeProvider from "./context/ThemeContext.tsx";
import LanguageProvider from "./context/LanguageContext.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import { prefetchRecipeBySlug } from "./api/recipe-details.api";
import "./index.css";
import App from "./App.tsx";

// Start fetching recipe data before React initializes the route.
const recipeMatch = window.location.pathname.match(
  /^\/recipes\/([^/]+)\/?$/,
);

if (recipeMatch) {
  try {
    prefetchRecipeBySlug(
      decodeURIComponent(recipeMatch[1]),
    );
  } catch {
    // Invalid URL encoding: let the normal route handle the error.
  }
}

const router = createBrowserRouter([{ path: "*", element: <App /> }]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
