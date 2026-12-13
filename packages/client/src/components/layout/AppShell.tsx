import { Suspense, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

import AdminShell from "./AdminShell";
import BusinessShell from "../business/BusinessShell";
import Footer from "./Footer";
import RouteTransitionOverlay from "./RouteTransitionOverlay";
import Navbar from "../navigation/Navbar";

import { useAuth } from "../../hooks/useAuth";

interface AppShellProps {
  children: ReactNode;
}

function RouteLoadingFallback() {
  return (
    <main
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-stone-300 border-t-orange-500 dark:border-stone-700 dark:border-t-orange-400"
        aria-hidden="true"
      />
    </main>
  );
}

function AppShell({ children }: AppShellProps) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  // The business section is its own site: own header, own nav, own footer.
  const isBusinessSection =
    location.pathname === "/business" ||
    location.pathname.startsWith("/business/");

  let shell;

  if (isBusinessSection) {
    shell = <BusinessShell>{children}</BusinessShell>;
  } else if (!isLoading && user?.role === "admin") {
    shell = <AdminShell>{children}</AdminShell>;
  } else {
    shell = (
      <div className="app-shell relative overflow-x-clip">
        <Navbar />

        <Suspense fallback={<RouteLoadingFallback />}>
          <main className="app-main">{children}</main>
          <Footer />
        </Suspense>
      </div>
    );
  }

  return (
    <>
      <RouteTransitionOverlay />
      {shell}
    </>
  );
}

export default AppShell;
