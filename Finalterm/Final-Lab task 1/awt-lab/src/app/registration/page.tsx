// src/app/registration/page.tsx - 1. Home (Server Component)
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome, {student.name}</h1>

      <div className="card">
        <p>Name: {student.name}</p>
        <p>ID: {student.id}</p>
        <p>Completed courses: {student.completed.join(", ")}</p>
      </div>

      <div className="card">
        <h2>Registration rules</h2>
        <ol>
          <li>No duplicate: you cannot take the same course twice.</li>
          <li>Prerequisite: all prerequisites must be completed.</li>
          <li>Seat limit: the course must have fewer than {MAX_SEATS} students.</li>
          <li>Credit limit: total credits cannot go above {MAX_CREDITS}.</li>
        </ol>
      </div>

      <Link href="/registration/register" className="btn">
        Start registration
      </Link>
    </div>
  );
}
