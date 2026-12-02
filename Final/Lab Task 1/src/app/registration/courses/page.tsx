import Link from "next/link";
import { initialCourses, MAX_SEATS, student } from "../data";

export default function OfferedCoursesPage() {
  return (
    <div>
      <div className="card">
        <h1>Offered Courses</h1>
        <p>
          <strong>Student:</strong> {student.name} ({student.id}) |{" "}
          <strong>Completed:</strong> {student.completed.join(", ")}
        </p>
      </div>

      <div className="card">
        <table className="course-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => {
              const left = MAX_SEATS - c.enrolled;
              return (
                <tr key={c.code}>
                  <td>
                    <Link
                      href={`/registration/courses/${c.code.replace(" ", "-")}`}
                      className="course-link"
                    >
                      {c.code}
                    </Link>
                  </td>
                  <td>{c.name}</td>
                  <td>{c.credits}</td>
                  <td>{c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</td>
                  <td>
                    {c.enrolled} / {MAX_SEATS}
                  </td>
                  <td>
                    {c.enrolled >= MAX_SEATS ? (
                      <span className="badge-full">FULL</span>
                    ) : (
                      <span className="badge-open">{left} seats left</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
