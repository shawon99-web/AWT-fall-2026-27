"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { events } from "../data";

type Errors = { name?: string; studentId?: string; email?: string; eventId?: string };

function inputClass(hasError: boolean) {
  return hasError
    ? "w-full rounded-lg border border-red-500 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
    : "w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500";
}

function RegisterForm() {
  const params = useSearchParams();
  const picked = events.find((e) => String(e.id) === params.get("event") && e.booked < e.seats);

  const [form, setForm] = useState({
    name: "",
    studentId: "",
    email: "",
    eventId: picked ? String(picked.id) : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<{ name: string; eventTitle: string } | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  }

  function validate(): Errors {
    const found: Errors = {};
    if (!form.name.trim()) found.name = "Full name is required.";
    if (!form.studentId.trim()) found.studentId = "Student ID is required.";
    if (!form.email.trim()) found.email = "Email is required.";
    else if (!form.email.includes("@")) found.email = "Enter a valid email address.";
    if (!form.eventId) found.eventId = "Please choose an event.";
    return found;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const chosen = events.find((ev) => String(ev.id) === form.eventId);
    setDone({ name: form.name.trim(), eventTitle: chosen ? chosen.title : "" });
  }

  function handleReset() {
    setForm({ name: "", studentId: "", email: "", eventId: "" });
    setErrors({});
    setDone(null);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-green-200 bg-green-50 p-8 text-green-800 shadow-lg">
        <h1 className="text-2xl font-bold">Registration successful!</h1>
        <p className="mt-3">
          Thank you, <span className="font-semibold">{done.name}</span>. You are registered for{" "}
          <span className="font-semibold">{done.eventTitle}</span>.
        </p>
        <button
          onClick={handleReset}
          className="mt-6 rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800"
        >
          Register another person
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg md:p-8"
    >
      <h1 className="text-2xl font-bold">Register for an event</h1>
      <p className="mt-1 text-sm text-slate-600">Fill in all the fields below.</p>

      <div className="mt-6">
        <label htmlFor="name" className="mb-1 block text-sm font-medium">Full name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Rahim Ahmed"
          className={inputClass(!!errors.name)}
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>

      <div className="mt-4">
        <label htmlFor="studentId" className="mb-1 block text-sm font-medium">Student ID</label>
        <input
          id="studentId"
          name="studentId"
          type="text"
          value={form.studentId}
          onChange={handleChange}
          placeholder="23-50001-1"
          className={inputClass(!!errors.studentId)}
        />
        {errors.studentId && <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>}
      </div>

      <div className="mt-4">
        <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@student.aiub.edu"
          className={inputClass(!!errors.email)}
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>

      <div className="mt-4">
        <label htmlFor="eventId" className="mb-1 block text-sm font-medium">Event</label>
        <select
          id="eventId"
          name="eventId"
          value={form.eventId}
          onChange={handleChange}
          className={inputClass(!!errors.eventId)}
        >
          <option value="">Select an event</option>
          {events.map((ev) => (
            <option key={ev.id} value={ev.id} disabled={ev.booked >= ev.seats}>
              {ev.title} ({ev.date}){ev.booked >= ev.seats ? " - Sold out" : ""}
            </option>
          ))}
        </select>
        {errors.eventId && <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>}
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Register
      </button>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
