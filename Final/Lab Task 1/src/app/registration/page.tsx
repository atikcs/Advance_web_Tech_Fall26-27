import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

export default function RegistrationHomePage() {
  return (
    <div>
      <div className="card">
        <h1>Welcome, {student.name}</h1>
        <p>
          <strong>Student ID:</strong> {student.id}
        </p>
        <p>
          <strong>Completed Courses:</strong>{" "}
          {student.completed.map((code) => (
            <span key={code} className="badge-pass">
              {code}
            </span>
          ))}
        </p>
        <Link href="/registration/register" className="btn">
          Start Registration
        </Link>
      </div>

      <div className="card">
        <h2>Registration Rules</h2>
        <ol>
          <li>
            <strong>No duplicate:</strong> You cannot take a course that is
            already registered.
          </li>
          <li>
            <strong>Prerequisite:</strong> Every prerequisite of the course must
            be in your completed courses.
          </li>
          <li>
            <strong>Seat limit:</strong> A course must have fewer than{" "}
            {MAX_SEATS} students enrolled.
          </li>
          <li>
            <strong>Credit limit:</strong> Total registered credits plus course
            credits cannot exceed {MAX_CREDITS}.
          </li>
        </ol>
      </div>
    </div>
  );
}
