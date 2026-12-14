"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filtered = selected === "All" ? events : events.filter((e) => e.category === selected);

  return (
    <div>
      <h1 className="text-3xl font-bold">Events</h1>
      <p className="mt-1 text-slate-600">Pick a category to filter the events.</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={
              selected === cat
                ? "rounded-full border border-blue-600 bg-blue-600 px-5 py-2 text-sm font-semibold text-white"
                : "rounded-full border border-blue-600 bg-white px-5 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
