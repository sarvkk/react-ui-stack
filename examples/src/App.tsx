import { Suspense, lazy, useEffect, useState } from "react";
import { Toaster } from "sonner";

const Assistant = lazy(() => import("./Assistant.tsx"));
const Dashboard = lazy(() => import("./Dashboard.tsx"));
const Landing = lazy(() => import("./Landing.tsx"));

type CaseId = "dashboard" | "chat" | "landing";

const cases: { id: CaseId; label: string }[] = [
  { id: "dashboard", label: "Operations" },
  { id: "chat", label: "Assistant" },
  { id: "landing", label: "Workshop" },
];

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
        <Suspense fallback={<div className="demo-loading" role="status">Loading example</div>}>
          {activeCase === "dashboard" && <Dashboard />}
          {activeCase === "chat" && <Assistant />}
          {activeCase === "landing" && <Landing />}
        </Suspense>
      </main>
      <Toaster position="bottom-right" closeButton />
    </div>
  );
}
