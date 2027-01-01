import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { toast } from "sonner";

type Workshop = {
  id: string;
  date: string;
  name: string;
  time: string;
  price: string;
  seatsLeft: number;
};

const workshops: Workshop[] = [
  { id: "wheel", date: "January 9", name: "Wheel throwing for beginners", time: "Saturday, 10:00 to 13:00", price: "$86", seatsLeft: 4 },
  { id: "glaze", date: "January 10", name: "Glazing workshop", time: "Sunday, 13:30 to 16:00", price: "$72", seatsLeft: 6 },
  { id: "set", date: "January 16", name: "Breakfast set workshop", time: "Saturday, 10:00 to 14:00", price: "$118", seatsLeft: 2 },
];

const sectionIds = ["workshops", "visit"];

export default function Landing() {
  const [booked, setBooked] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeWorkshop, setActiveWorkshop] = useState<Workshop | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [seats, setSeats] = useState("1");
  const [errors, setErrors] = useState<{ name?: string; email?: string; seats?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const section = window.location.hash.slice(1);
    if (!sectionIds.includes(section)) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeWorkshop && !dialog.open) dialog.showModal();
    if (!activeWorkshop && dialog.open) dialog.close();
  }, [activeWorkshop]);

  function openBooking(workshop: Workshop) {
    setActiveWorkshop(workshop);
    setName("");
    setEmail("");
    setSeats("1");
    setErrors({});
    setSubmitting(false);
  }

  function closeBooking() {
    setActiveWorkshop(null);
  }

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeWorkshop) return;
    const nextErrors: { name?: string; email?: string; seats?: string } = {};
    if (!name.trim()) nextErrors.name = "Enter your name.";
    if (!email.trim() || !email.includes("@")) nextErrors.email = "Enter a valid email.";
    const seatCount = Number(seats);
    if (!Number.isInteger(seatCount) || seatCount < 1) nextErrors.seats = "Enter at least 1 seat.";
    else if (seatCount > activeWorkshop.seatsLeft) nextErrors.seats = `Only ${activeWorkshop.seatsLeft} seats left.`;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setBooked((current) => (current.includes(activeWorkshop.id) ? current : [...current, activeWorkshop.id]));
      setSubmitting(false);
      closeBooking();
      toast.success(`Booked ${activeWorkshop.name}`);
    }, 450);
  }

  return (
    <section id="landing" className="landing-demo" aria-label="Clayhouse pottery workshops">
      <header className="clay-nav">
        <a className="clay-brand" href="#landing">
          Clayhouse
        </a>
        <nav id="clay-nav-links" className={mobileMenuOpen ? "clay-links is-open" : "clay-links"} aria-label="Studio">
          <a href="#workshops" onClick={closeMenu}>
            Workshops
          </a>
          <a href="#visit" onClick={closeMenu}>
            Visit
          </a>
        </nav>
        <div className="clay-nav-right">
          <a href="#workshops" className="clay-primary" onClick={closeMenu}>
            Book a class
          </a>
          <button
            type="button"
            className="clay-menu-toggle"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            aria-controls="clay-nav-links"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main className="clay-main">
        <section className="clay-intro" aria-labelledby="clay-title">
          <div>
            <h1 id="clay-title">Weekend pottery workshops</h1>
            <p>Small-group classes in Oakland. Clay and tools are included.</p>
          </div>
          <img src="/stoneware.jpg" alt="Speckled stoneware cups and bowls with unglazed clay bases" />
        </section>

        <section className="clay-workshops" id="workshops">
          <h2>Upcoming workshops</h2>
          <ul className="clay-workshop-list">
            {workshops.map((workshop) => {
              const isBooked = booked.includes(workshop.id);
              const scarce = workshop.seatsLeft <= 2;
              return (
                <li key={workshop.id}>
                  <button type="button" className="clay-workshop-row" onClick={() => openBooking(workshop)}>
                    <span className="clay-workshop-date">{workshop.date}</span>
                    <span className="clay-workshop-copy">
                      <strong>{workshop.name}</strong>
                      <small>{workshop.time}</small>
                    </span>
                    <span className="clay-workshop-meta">
                      <span>{workshop.price}</span>
                      {isBooked ? (
                        <span>Booked</span>
                      ) : scarce ? (
                        <span className="clay-scarce">{workshop.seatsLeft} seats left</span>
                      ) : (
                        <span>{workshop.seatsLeft} seats left</span>
                      )}
                    </span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="clay-visit" id="visit">
          <h2>Visit the studio</h2>
          <p>1919 Telegraph Ave, Oakland</p>
          <p>Open Thursday to Sunday</p>
          <a href="mailto:hello@clayhouse.studio">hello@clayhouse.studio</a>
        </section>
      </main>

      <footer className="clay-footer">
        <span>Clayhouse</span>
        <span>Oakland</span>
      </footer>

      <dialog
        ref={dialogRef}
        className="clay-dialog"
        aria-labelledby="booking-title"
        onClose={closeBooking}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeBooking();
        }}
      >
        {activeWorkshop && (
          <form className="clay-dialog-form" onSubmit={submitBooking}>
            <div className="clay-dialog-head">
              <h2 id="booking-title">{activeWorkshop.name}</h2>
              <button type="button" className="clay-quiet" onClick={closeBooking}>
                Close
              </button>
            </div>
            <p className="clay-dialog-meta">
              {activeWorkshop.date}, {activeWorkshop.time}
            </p>
            <label htmlFor="booking-name">Name</label>
            <input
              id="booking-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              disabled={submitting}
            />
            {errors.name && <p className="clay-error">{errors.name}</p>}
            <label htmlFor="booking-email">Email</label>
            <input
              id="booking-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              disabled={submitting}
            />
            {errors.email && <p className="clay-error">{errors.email}</p>}
            <label htmlFor="booking-seats">Seats</label>
            <input
              id="booking-seats"
              type="number"
              min={1}
              max={activeWorkshop.seatsLeft}
              value={seats}
              onChange={(event) => setSeats(event.target.value)}
              disabled={submitting}
            />
            {errors.seats && <p className="clay-error">{errors.seats}</p>}
            <button className="clay-primary" type="submit" disabled={submitting}>
              {submitting ? "Booking class" : "Book class"}
            </button>
          </form>
        )}
      </dialog>
    </section>
  );
}
