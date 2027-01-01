import { Suspense, lazy, useEffect, useState } from "react";
import { Toaster, toast } from "sonner";

const Assistant = lazy(() => import("./Assistant.tsx"));
const Dashboard = lazy(() => import("./Dashboard.tsx"));
const Landing = lazy(() => import("./Landing.tsx"));

type CaseId = "dashboard" | "chat" | "landing";

const cases: { id: CaseId; label: string }[] = [
  { id: "dashboard", label: "Operations" },
  { id: "chat", label: "Assistant" },
  { id: "landing", label: "Workshop" },
];

function ExampleFallback({ caseId }: { caseId: CaseId }) {
  if (caseId === "chat") {
    return (
      <div className="assistant-demo demo-skeleton" aria-busy="true" aria-label="Loading assistant">
        <div className="demo-skeleton-pane" />
        <div className="demo-skeleton-pane" />
        <div className="demo-skeleton-pane" />
      </div>
    );
  }
  if (caseId === "landing") {
    return (
      <div className="landing-demo demo-skeleton" aria-busy="true" aria-label="Loading workshops">
        <div className="demo-skeleton-hero" />
        <div className="demo-skeleton-row" />
        <div className="demo-skeleton-row" />
        <div className="demo-skeleton-row" />
      </div>
    );
  }
  return (
    <div className="dashboard-demo" aria-busy="true" aria-label="Loading shipments">
      <aside className="ops-rail">
        <p className="ops-product">Southline</p>
      </aside>
      <header className="ops-topbar">
        <h1>Shipments</h1>
      </header>
      <div className="ops-layout">
        <div className="ops-table-wrap">
          <div className="ops-skeleton-head" />
          {Array.from({ length: 6 }, (_, index) => (
            <div className="ops-skeleton-row" key={index} />
          ))}
          <div className="ops-skeleton-more" />
        </div>
      </div>
    </div>
  );
}

function readCaseFromHash(): CaseId {
  switch (window.location.hash.slice(1).split("?")[0]) {
    case "chat":
      return "chat";
    case "landing":
    case "workshops":
    case "visit":
      return "landing";
    case "dashboard":
    default:
      return "dashboard";
  }
}

export default function App() {
  const [activeCase, setActiveCase] = useState<CaseId>(readCaseFromHash);

  useEffect(() => {
    const syncHash = () => setActiveCase(readCaseFromHash());
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    toast.dismiss();
    const hash = window.location.hash.slice(1).split("?")[0];
    if (hash === "workshops" || hash === "visit") return;
    window.scrollTo(0, 0);
  }, [activeCase]);

  return (
    <div className="examples-shell">
      <header className="examples-header">
        <a className="examples-brand" href="#dashboard">
          react-ui-stack
        </a>
        <nav className="examples-nav" aria-label="Example cases">
          {cases.map(({ id, label }) => (
            <a
              key={id}
              className={`examples-nav-link ${activeCase === id ? "is-active" : ""}`}
              href={`#${id}`}
              aria-current={activeCase === id ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main className="examples-main">
        <Suspense fallback={<ExampleFallback caseId={activeCase} />}>
          {activeCase === "dashboard" && <Dashboard />}
          {activeCase === "chat" && <Assistant />}
          {activeCase === "landing" && <Landing />}
        </Suspense>
      </main>
      <Toaster position="bottom-right" closeButton />
    </div>
  );
}
