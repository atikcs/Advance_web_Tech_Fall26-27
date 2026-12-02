import Link from "next/link";
import type { ReactNode } from "react";
import "./styles.css";

export default function RegistrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div>
      <nav className="navbar">
        <p className="navbar-title">AIUB Course Registration</p>
        <div className="nav-links">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/courses/CSC-2106">Course Detail</Link>
          <Link href="/registration/register">Register</Link>
        </div>
      </nav>
      <div className="container">{children}</div>
    </div>
  );
}
