import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/hooks/useLanguage";
import Index from "./pages/Index";

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

// Route modules resolve before React Router starts a native view transition.
const router = createBrowserRouter([
  { path: "/", Component: Index },
  { path: "/case/:slug", lazy: async () => ({ Component: (await import("./pages/CasePage")).default }) },
  { path: "/resume/:lang", lazy: async () => ({ Component: (await import("./pages/ResumePage")).default }) },
  { path: "*", lazy: async () => ({ Component: (await import("./pages/NotFound")).default }) },
], { basename: routerBasename });

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="portfolio-theme">
    <LanguageProvider>
      <RouterProvider router={router} fallbackElement={null} />
    </LanguageProvider>
  </ThemeProvider>
);

export default App;
