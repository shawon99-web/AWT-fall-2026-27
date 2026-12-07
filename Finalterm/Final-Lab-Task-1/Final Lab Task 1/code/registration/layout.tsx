// src/app/registration/layout.tsx
import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav>
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2106">Course detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main>{children}</main>
    </div>
  );
}
