import { useEffect, useMemo, useRef, useState } from "react";
import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { ChevronRight, Search } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

type Period = "Day" | "Week" | "Month";
type StatusFilter = "all" | "delayed" | "on-route" | "delivered";
type ShipmentStatus = "On route" | "Delayed" | "Delivered";
type ScanPoint = { label: string; parcels: number | null };

type Shipment = {
  id: string;
  destination: string;
  route: string;
  driver: string;
  eta: string;
  status: ShipmentStatus;
  note: string;
};

const PAGE_SIZE = 6;

const chartData: Record<Period, ScanPoint[]> = {
  Day: [
    { label: "8:00", parcels: 34 },
    { label: "10:00", parcels: 58 },
    { label: "12:00", parcels: 46 },
    { label: "14:00", parcels: 71 },
    { label: "16:00", parcels: 63 },
    { label: "18:00", parcels: 39 },
  ],
  Week: [
    { label: "Mon", parcels: 64 },
    { label: "Tue", parcels: 82 },
    { label: "Wed", parcels: 73 },
    { label: "Thu", parcels: 96 },
    { label: "Fri", parcels: 68 },
    { label: "Sat", parcels: 48 },
    { label: "Sun", parcels: 57 },
  ],
  Month: [
    { label: "Week 1", parcels: 238 },
    { label: "Week 2", parcels: 284 },
    { label: "Week 3", parcels: 251 },
    { label: "Week 4", parcels: 319 },
  ],
};

const shipments: Shipment[] = [
  { id: "SL-4821", destination: "West End", route: "Route 4", driver: "Ada Reyes", eta: "10:42", status: "Delayed", note: "Held at the West End depot after a missed scan." },
  { id: "SL-4817", destination: "North Shore", route: "Route 12", driver: "Milo Chen", eta: "11:05", status: "On route", note: "Left the hub at 9:18." },
  { id: "SL-4802", destination: "Old Town", route: "Route 3", driver: "Nia Patel", eta: "11:18", status: "On route", note: "Two stops remaining." },
  { id: "SL-4794", destination: "East Ridge", route: "Route 8", driver: "Theo Brooks", eta: "11:36", status: "Delivered", note: "Signed for at the loading dock." },
  { id: "SL-4788", destination: "Harbor", route: "Route 2", driver: "Priya Shah", eta: "11:50", status: "Delayed", note: "Driver reported a road closure on Harbor Ave." },
  { id: "SL-4781", destination: "Mill District", route: "Route 9", driver: "Jonah Ellis", eta: "12:04", status: "On route", note: "On schedule." },
  { id: "SL-4776", destination: "South Gate", route: "Route 6", driver: "Camille Ortiz", eta: "12:15", status: "On route", note: "Left the hub at 10:02." },
  { id: "SL-4769", destination: "West End", route: "Route 4", driver: "Ada Reyes", eta: "12:28", status: "Delivered", note: "Left with reception." },
  { id: "SL-4760", destination: "North Shore", route: "Route 12", driver: "Milo Chen", eta: "12:40", status: "Delayed", note: "Recipient asked to hold until 13:00." },
  { id: "SL-4752", destination: "Old Town", route: "Route 3", driver: "Nia Patel", eta: "12:55", status: "On route", note: "Four stops remaining." },
];

const statusFilters: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "delayed", label: "Delayed" },
  { id: "on-route", label: "On route" },
  { id: "delivered", label: "Delivered" },
];

function isPeriod(value: string | null): value is Period {
  return value === "Day" || value === "Week" || value === "Month";
}

function isStatusFilter(value: string | null): value is StatusFilter {
  return value === "all" || value === "delayed" || value === "on-route" || value === "delivered";
}

function statusToFilter(status: ShipmentStatus): StatusFilter {
  switch (status) {
    case "Delayed":
      return "delayed";
    case "On route":
      return "on-route";
    case "Delivered":
      return "delivered";
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
}

function readSearchState(): { query: string; status: StatusFilter; period: Period } {
  const params = new URLSearchParams(window.location.search);
  const status = params.get("status");
  const period = params.get("period");
  return {
    query: params.get("q") ?? "",
    status: isStatusFilter(status) ? status : "all",
    period: isPeriod(period) ? period : "Week",
  };
}

function writeSearchState(next: { query: string; status: StatusFilter; period: Period }) {
  const params = new URLSearchParams(window.location.search);
  if (next.query.trim()) params.set("q", next.query.trim());
  else params.delete("q");
  if (next.status === "all") params.delete("status");
  else params.set("status", next.status);
  if (next.period === "Week") params.delete("period");
  else params.set("period", next.period);
  const search = params.toString();
  const url = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash || "#dashboard"}`;
  window.history.replaceState(null, "", url);
}

function SquareMark({ cx, cy }: { cx?: number; cy?: number }) {
  if (cx === undefined || cy === undefined) return null;
  return <rect x={cx - 3.5} y={cy - 3.5} width={7} height={7} fill="#2455cf" />;
}

export default function Dashboard() {
  const initial = readSearchState();
  const [query, setQuery] = useState(initial.query);
  const [status, setStatus] = useState<StatusFilter>(initial.status);
  const [period, setPeriod] = useState<Period>(initial.period);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loadState, setLoadState] = useState<"loading" | "ready">("loading");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadState("ready"), 420);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    writeSearchState({ query, status, period });
  }, [query, status, period]);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const delayedCount = useMemo(
    () => shipments.filter((shipment) => shipment.status === "Delayed").length,
    [],
  );

  const filteredShipments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return shipments.filter((shipment) => {
      const matchesStatus = status === "all" || statusToFilter(shipment.status) === status;
      const haystack = `${shipment.id} ${shipment.destination} ${shipment.route} ${shipment.driver} ${shipment.status}`.toLowerCase();
      return matchesStatus && (!normalized || haystack.includes(normalized));
    });
  }, [query, status]);

  const visibleShipments = filteredShipments.slice(0, visibleCount);
  const selectedShipment = shipments.find((shipment) => shipment.id === selectedId) ?? null;
  const periodTotal = chartData[period].reduce((sum, point) => sum + (point.parcels ?? 0), 0);

  function updateStatus(next: StatusFilter) {
    setStatus(next);
    setVisibleCount(PAGE_SIZE);
    setSelectedId(null);
  }

  function exportShipments() {
    toast.success("Shipments exported");
  }

  return (
    <section id="dashboard" className="dashboard-demo" aria-labelledby="dashboard-title">
      <aside className="ops-rail">
        <p className="ops-product">Southline</p>
        <div className="ops-filters" role="group" aria-label="Shipment status">
          {statusFilters.map((filter) => {
            const selected = status === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={selected ? "ops-filter is-selected" : "ops-filter"}
                aria-pressed={selected}
                onClick={() => updateStatus(filter.id)}
              >
                {filter.label}
                {filter.id === "delayed" && (
                  <NumberFlowGroup>
                    <NumberFlow className="ops-filter-count" value={delayedCount} />
                  </NumberFlowGroup>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      <header className="ops-topbar">
        <h1 id="dashboard-title">Shipments</h1>
        <div className="ops-top-actions">
          <label className="ops-search">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search shipments</span>
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search shipments"
            />
          </label>
          <button className="ops-primary" type="button" onClick={exportShipments}>
            Export shipments
          </button>
        </div>
      </header>

      <div className="ops-layout">
        <div className="ops-main">
          {loadState === "loading" ? (
            <div className="ops-table-wrap" aria-busy="true" aria-label="Loading shipments">
              <div className="ops-skeleton-head" />
              {Array.from({ length: PAGE_SIZE }, (_, index) => (
                <div className="ops-skeleton-row" key={index} />
              ))}
            </div>
          ) : filteredShipments.length === 0 ? (
            <div className="ops-empty">
              <p>No shipments match this search.</p>
              <button
                type="button"
                className="ops-quiet"
                onClick={() => {
                  setQuery("");
                  updateStatus("all");
                }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="ops-table-wrap">
              <table className="ops-table">
                <thead>
                  <tr>
                    <th scope="col">Shipment</th>
                    <th scope="col">Destination</th>
                    <th scope="col">Route</th>
                    <th scope="col">Driver</th>
                    <th scope="col">ETA</th>
                    <th scope="col">Status</th>
                    <th scope="col">
                      <span className="sr-only">Open</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleShipments.map((shipment) => {
                    const selected = selectedId === shipment.id;
                    return (
                      <tr
                        key={shipment.id}
                        className={selected ? "is-selected" : undefined}
                        tabIndex={0}
                        aria-selected={selected}
                        onClick={() => setSelectedId(shipment.id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setSelectedId(shipment.id);
                          }
                        }}
                      >
                        <td className="ops-id">{shipment.id}</td>
                        <td>{shipment.destination}</td>
                        <td>{shipment.route}</td>
                        <td>{shipment.driver}</td>
                        <td className="ops-eta">{shipment.eta}</td>
                        <td>
                          {shipment.status === "Delayed" ? (
                            <span className="ops-badge">Delayed</span>
                          ) : (
                            shipment.status
                          )}
                        </td>
                        <td className="ops-chevron">
                          <ChevronRight size={16} aria-hidden="true" />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredShipments.length > visibleCount && (
                <button
                  type="button"
                  className="ops-quiet ops-show-more"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                >
                  Show more
                </button>
              )}
            </div>
          )}

          <section className="ops-chart-block" aria-labelledby="volume-title">
            <div className="ops-chart-head">
              <div>
                <h2 id="volume-title">Parcels scanned</h2>
                <p className="ops-chart-total">
                  <NumberFlowGroup>
                    <NumberFlow value={periodTotal} />
                  </NumberFlowGroup>
                </p>
              </div>
              <div className="ops-period" role="group" aria-label="Chart period">
                {(["Day", "Week", "Month"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={period === option}
                    className={period === option ? "is-selected" : undefined}
                    onClick={() => setPeriod(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="ops-chart" role="img" aria-label={`Parcels scanned by ${period.toLowerCase()}`}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData[period]} accessibilityLayer margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#d5dbe1" />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#5c6770", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#5c6770", fontSize: 12 }} width={36} />
                  <Tooltip
                    cursor={{ stroke: "#2455cf", strokeWidth: 1 }}
                    contentStyle={{ border: "1px solid #d5dbe1", borderRadius: 4, fontSize: 13 }}
                  />
                  <Line
                    type="linear"
                    dataKey="parcels"
                    stroke="#2455cf"
                    strokeWidth={2}
                    dot={<SquareMark />}
                    activeDot={<SquareMark />}
                    connectNulls={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {selectedShipment && (
          <aside className="ops-detail" aria-labelledby="shipment-detail-title">
            <div className="ops-detail-head">
              <h2 id="shipment-detail-title">{selectedShipment.id}</h2>
              <button type="button" className="ops-quiet" onClick={() => setSelectedId(null)}>
                Close
              </button>
            </div>
            <p className="ops-detail-note">{selectedShipment.note}</p>
          </aside>
        )}
      </div>
    </section>
  );
}
