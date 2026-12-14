import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  const stats = [
    { label: "Events", value: events.length },
    { label: "Total seats", value: totalSeats },
    { label: "Seats booked", value: totalBooked },
  ];

  return (
    <div>
      {/* Hero banner */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-6 text-white shadow-lg md:p-10">
        <h1 className="text-4xl font-extrabold md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-4 max-w-2xl text-base text-sky-100 md:text-lg">
          Four days of coding contests, hands-on workshops and project showcases. Join us from
          January 10 to 13 and build something great.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      {/* Stats */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow">
            <p className="text-3xl font-bold text-blue-600">{s.value}</p>
            <p className="mt-1 text-sm text-slate-600">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Featured events */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured events</h2>
          <Link href="/techfest/events" className="text-sm font-semibold text-blue-600 hover:text-blue-800">
            View all events
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
