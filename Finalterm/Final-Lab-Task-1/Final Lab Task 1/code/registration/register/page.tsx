"use client";

// src/app/registration/register/page.tsx - 4. Register (Client Component)
import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, Course } from "../data";

type Message = { type: "success" | "error"; text: string };

// ---------- Components ----------
function CourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled === MAX_SEATS ? (
          <span className="full">FULL</span>
        ) : (
          <span>({MAX_SEATS - course.enrolled} seats left)</span>
        )}
      </td>
      <td>
        <button onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="card">
      <h2>Registered courses</h2>
      <p>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        registered.map((c) => (
          <p key={c.code}>
            {c.code} ({c.credits} cr){" "}
            <button className="drop" onClick={() => onDrop(c.code)}>
              Drop
            </button>
          </p>
        ))
      )}
    </div>
  );
}

// ---------- Page ----------
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // 1. No duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ type: "error", text: `You have already taken ${code}.` });
      return;
    }

    // 2. Prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({ type: "error", text: `Cannot take ${code}. Prerequisite not completed: ${missing}.` });
      return;
    }

    // 3. Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ type: "error", text: `${code} is FULL (${course.enrolled}/${MAX_SEATS}).` });
      return;
    }

    // 4. Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      });
      return;
    }

    // All rules passed
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ type: "success", text: `${code} registered successfully.` });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ type: "success", text: `${code} dropped.` });
  }

  return (
    <div>
      <h1>Register courses</h1>

      {message && <p className={message.type}>{message.text}</p>}

      <div className="row">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>

        <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
      </div>
    </div>
  );
}
