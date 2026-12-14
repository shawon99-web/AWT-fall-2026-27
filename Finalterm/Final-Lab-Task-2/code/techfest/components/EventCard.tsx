"use client";

import { useRouter } from "next/navigation";
import { events } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export type EventItem = (typeof events)[number];

export default function EventCard({ event }: { event: EventItem }) {
  const router = useRouter();
  const isFull = event.booked >= event.seats;

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow transition-shadow duration-200 hover:shadow-xl">
      <div className="mb-3">
        <CategoryBadge category={event.category} />
      </div>

      <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
      <p className="mt-1 text-sm text-slate-600">Date: {event.date}</p>
      <p className="text-sm text-slate-600">Venue: {event.venue}</p>

      <div className="mt-4">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <div className="mt-auto pt-5">
        <button
          disabled={isFull}
          onClick={() => router.push(`/techfest/register?event=${event.id}`)}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:bg-gray-300"
        >
          {isFull ? "Sold out" : "Book"}
        </button>
      </div>
    </div>
  );
}
