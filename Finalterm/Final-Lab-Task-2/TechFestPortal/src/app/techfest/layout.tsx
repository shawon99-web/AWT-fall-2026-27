import Link from "next/link";

export default function TechFestLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <nav className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-3 py-4 text-white sm:px-6">
        <Link href="/techfest" className="text-base font-bold tracking-wide sm:text-xl">
          AIUB <span className="text-sky-400">Tech Fest</span> 2026
        </Link>
        <div className="flex gap-3 text-sm sm:gap-6 sm:text-base">
          <Link href="/techfest" className="hover:text-sky-400">Home</Link>
          <Link href="/techfest/events" className="hover:text-sky-400">Events</Link>
          <Link href="/techfest/register" className="hover:text-sky-400">Register</Link>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
