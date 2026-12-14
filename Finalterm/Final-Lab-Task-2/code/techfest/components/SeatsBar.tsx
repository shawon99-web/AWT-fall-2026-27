export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
  const isFull = booked >= seats;
  const percent = Math.round((booked / seats) * 100);

  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-600">
        <span>
          {booked} / {seats} booked
        </span>
        <span className={isFull ? "font-semibold text-red-600" : "text-slate-600"}>
          {isFull ? "Full" : `${seats - booked} left`}
        </span>
      </div>

      {/* grey track */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        {/* coloured fill: the only inline style in the project */}
        <div
          className={isFull ? "h-full rounded-full bg-red-500" : "h-full rounded-full bg-emerald-500"}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
