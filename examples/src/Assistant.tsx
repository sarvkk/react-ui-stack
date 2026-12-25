import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowDown, ChevronDown, ChevronRight, Copy, Search } from "lucide-react";
import { MessageScroller } from "@shadcn/react/message-scroller";
import { toast } from "sonner";

type ThreadMessage =
  | { kind: "user"; id: string; body: string; time: string }
  | { kind: "assistant"; id: string; body: string; time: string }
  | {
      kind: "approval";
      id: string;
      title: string;
      vendor: string;
      due: string;
      summary: string;
      time: string;
      status: "pending" | "approved" | "declined";
    };

const threadList = [
  { id: "northstar", title: "Northstar renewal", summary: "Counter draft ready", group: "today", active: true },
  { id: "vendor-review", title: "Q4 vendor review", summary: "Spend by vendor", group: "today", active: false },
  { id: "support-report", title: "Support volume report", summary: "Ticket counts", group: "today", active: false },
  { id: "clause-lookup", title: "Contract clause lookup", summary: "Friday", group: "recent", active: false },
  { id: "onboarding", title: "Onboarding checklist", summary: "Thursday", group: "recent", active: false },
] as const;

const starterMessages: ThreadMessage[] = [
  {
    kind: "assistant",
    id: "m1",
    time: "10:14",
    body: "The Northstar renewal raises the annual fee 14%, extends the term to 24 months, and removes quarterly service credits.",
  },
  {
    kind: "user",
    id: "m2",
    time: "10:15",
    body: "Draft a counter that keeps the current term and asks them to hold the increase under 6%.",
  },
  {
    kind: "assistant",
    id: "m3",
    time: "10:15",
    body: "The draft keeps the 12-month term, caps the increase at 5.5%, and retains the quarterly credit.",
  },
  {
    kind: "approval",
    id: "approval-1",
    time: "10:16",
    title: "Renewal counter",
    vendor: "Northstar Cloud",
    due: "Due Dec 27",
    summary: "Request a 5.5% cap, keep the 12-month term, and keep quarterly service credits.",
    status: "pending",
  },
];

const sourceFiles = [
  { id: "proposal", name: "2027 renewal proposal", detail: "PDF, 8 pages" },
  { id: "msa", name: "Northstar MSA 2026", detail: "PDF, 24 pages" },
  { id: "service", name: "Q3 service report", detail: "Spreadsheet" },
] as const;

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(date);
}

function AssistantMessage({ body, time }: { body: string; time: string }) {
  return (
    <article className="chat-row">
      <div className="chat-meta">
        <strong>Morrow</strong>
        <span>{time}</span>
        <button
          type="button"
          aria-label="Copy message"
          onClick={() => {
            if (!navigator.clipboard) {
              toast.error("Clipboard is unavailable in this browser.");
              return;
            }
            navigator.clipboard
              .writeText(body)
              .then(() => toast.success("Copied"))
              .catch(() => toast.error("Could not copy the message."));
          }}
        >
          <Copy size={14} aria-hidden="true" />
        </button>
      </div>
      <p className="chat-assistant-body">{body}</p>
    </article>
  );
}

function UserMessage({ body, time }: { body: string; time: string }) {
  return (
    <article className="chat-row chat-row-user">
      <div className="chat-meta">
        <span>{time}</span>
        <strong>You</strong>
      </div>
      <p className="chat-user-body">{body}</p>
    </article>
  );
}

function ApprovalMessage({
  message,
  onDecision,
}: {
  message: Extract<ThreadMessage, { kind: "approval" }>;
  onDecision: (id: string, decision: "approved" | "declined") => void;
}) {
  return (
    <article className="chat-approval">
      <div className="chat-approval-head">
        <h2>{message.title}</h2>
        <span>{message.time}</span>
      </div>
      <p>{message.summary}</p>
      {message.status === "pending" ? (
        <div className="chat-approval-actions">
          <button type="button" className="chat-quiet" onClick={() => onDecision(message.id, "declined")}>
            Request changes
          </button>
          <button type="button" className="chat-approve" onClick={() => onDecision(message.id, "approved")}>
            Approve draft
          </button>
        </div>
      ) : (
        <p className={`chat-approval-result ${message.status}`}>
          {message.status === "approved" ? "Draft approved" : "Changes requested"}
        </p>
      )}
    </article>
  );
}

function ReviewPanel() {
  return (
    <>
      <h2>Northstar Cloud</h2>
      <p className="chat-due">Due Dec 27</p>
      <dl className="chat-changes">
        <div>
          <dt>Annual increase</dt>
          <dd className="is-alert">+14%</dd>
        </div>
        <div>
          <dt>Contract length</dt>
          <dd className="is-alert">12 to 24 months</dd>
        </div>
        <div>
          <dt>Service credits</dt>
          <dd className="is-alert">Removed</dd>
        </div>
      </dl>
      <h3>Source files</h3>
      <ul className="chat-files">
        {sourceFiles.map((file) => (
          <li key={file.id}>
            <button type="button" onClick={() => toast(`${file.name} opened`)}>
              <span>
                <strong>{file.name}</strong>
                <small>{file.detail}</small>
              </span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <p className="chat-deadline">Send a counter before Friday, Dec 25 to keep the current terms.</p>
    </>
  );
}

export default function Assistant() {
  const [messages, setMessages] = useState<ThreadMessage[]>(starterMessages);
  const [draft, setDraft] = useState("");
  const [threadQuery, setThreadQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const normalizedThreadQuery = threadQuery.trim().toLowerCase();
  const filteredThreads = threadList.filter((thread) =>
    `${thread.title} ${thread.summary}`.toLowerCase().includes(normalizedThreadQuery),
  );
  const todayThreads = filteredThreads.filter((thread) => thread.group === "today");
  const recentThreads = filteredThreads.filter((thread) => thread.group === "recent");

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body || isThinking) return;
    const userMessage: ThreadMessage = { kind: "user", id: `user-${Date.now()}`, body, time: formatTime(new Date()) };
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setIsThinking(true);
    window.setTimeout(() => {
      const reply: ThreadMessage = {
        kind: "assistant",
        id: `assistant-${Date.now()}`,
        body: "I added that to the review. I can pull the matching terms and update the draft for your approval.",
        time: formatTime(new Date()),
      };
      setMessages((current) => [...current, reply]);
      setIsThinking(false);
    }, 700);
  }

  function decide(id: string, decision: "approved" | "declined") {
    setMessages((current) =>
      current.map((message) => (message.kind === "approval" && message.id === id ? { ...message, status: decision } : message)),
    );
    toast.success(decision === "approved" ? "Draft approved" : "Changes requested");
  }

  return (
    <section id="chat" className="assistant-demo" aria-label="Morrow assistant">
      <aside className="chat-sidebar">
        <div className="chat-brand">Morrow</div>
        <button
          type="button"
          className="chat-new"
          onClick={() => {
            setMessages(starterMessages);
            toast("Conversation reset");
          }}
        >
          New conversation
        </button>
        <label className="chat-search">
          <Search size={14} aria-hidden="true" />
          <span className="sr-only">Search conversations</span>
          <input
            value={threadQuery}
            onChange={(event) => setThreadQuery(event.target.value)}
            placeholder="Search conversations"
          />
        </label>
        {todayThreads.length > 0 && <p className="chat-group">Today</p>}
        {todayThreads.map((thread) => (
          <button
            key={thread.id}
            type="button"
            className={`chat-thread ${thread.active ? "is-active" : ""}`}
            onClick={() => {
              if (!thread.active) toast("This sample conversation is not loaded.");
            }}
          >
            <strong>{thread.title}</strong>
            <small>{thread.summary}</small>
          </button>
        ))}
        {recentThreads.length > 0 && <p className="chat-group">Recent</p>}
        {recentThreads.map((thread) => (
          <button
            key={thread.id}
            type="button"
            className="chat-thread"
            onClick={() => toast("This sample conversation is not loaded.")}
          >
            <strong>{thread.title}</strong>
            <small>{thread.summary}</small>
          </button>
        ))}
        {filteredThreads.length === 0 && <p className="chat-empty">No conversations match “{threadQuery}”.</p>}
      </aside>

      <div className="chat-center">
        <header className="chat-topbar">
          <h1>Northstar renewal</h1>
        </header>
        <details className="chat-review-mobile">
          <summary>
            Northstar Cloud
            <span className="chat-due">Due Dec 27</span>
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className="chat-review-mobile-body">
            <ReviewPanel />
          </div>
        </details>
        <div className="chat-thread-area">
          <MessageScroller.Provider autoScroll defaultScrollPosition="last-anchor">
            <MessageScroller.Root className="message-scroller">
              <MessageScroller.Viewport className="message-viewport">
                <MessageScroller.Content className="message-content">
                  <p className="chat-date">December 20</p>
                  {messages.map((message) => (
                    <MessageScroller.Item key={message.id} messageId={message.id} scrollAnchor={message.kind === "user"}>
                      {message.kind === "user" && <UserMessage body={message.body} time={message.time} />}
                      {message.kind === "assistant" && <AssistantMessage body={message.body} time={message.time} />}
                      {message.kind === "approval" && <ApprovalMessage message={message} onDecision={decide} />}
                    </MessageScroller.Item>
                  ))}
                  {isThinking && (
                    <p className="chat-thinking" role="status">
                      Reviewing the renewal
                    </p>
                  )}
                </MessageScroller.Content>
              </MessageScroller.Viewport>
              <MessageScroller.Button className="chat-jump">
                <ArrowDown size={14} aria-hidden="true" />
                Latest
              </MessageScroller.Button>
            </MessageScroller.Root>
          </MessageScroller.Provider>
        </div>
        <div className="chat-composer-wrap">
          <div className="chat-suggestions">
            <button type="button" onClick={() => setDraft("Show the language from last year's agreement.")}>
              Compare with last year
            </button>
            <button type="button" onClick={() => setDraft("What changes if we accept a 7% increase?")}>
              Model a 7% increase
            </button>
          </div>
          <form className="chat-composer" onSubmit={sendMessage}>
            <label className="sr-only" htmlFor="chat-prompt">
              Message Morrow
            </label>
            <textarea
              id="chat-prompt"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about the renewal"
              rows={2}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />
            <button className="chat-primary" type="submit" disabled={!draft.trim() || isThinking}>
              Send message
            </button>
          </form>
        </div>
      </div>

      <aside className="chat-review" aria-label="Renewal review">
        <ReviewPanel />
      </aside>
    </section>
  );
}
