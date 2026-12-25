import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import RevealRoot from "./components/feature/RevealRoot";
import ScrollProgress from "./components/feature/ScrollProgress";
import ScrollToTop from "./components/feature/ScrollToTop";
import AgentWidget from "./components/feature/AgentWidget";
import Analytics from "./components/feature/Analytics";

/** Everything inside the router. The build renders it too, see src/entry-server.tsx. */
export function AppShell() {
  return (
    <>
      <Analytics />
      <ScrollToTop />
      <ScrollProgress />
      <RevealRoot />
      <AgentWidget />
      <Suspense fallback={<div className="min-h-screen bg-night-950" aria-hidden="true" />}>
        <AppRoutes />
      </Suspense>
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;