import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export const instant = false;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq.find((p) => !student.completed.includes(p));
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <div>
      <div className="card">
        <h1>
          {course.code} - {course.name}
        </h1>
        <p>
          <strong>Credits:</strong> {course.credits}
        </p>
        <p>
          <strong>Prerequisite:</strong>{" "}
          {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
        </p>
        <p>
          <strong>Seats:</strong> {course.enrolled} / {MAX_SEATS} (
          {course.enrolled >= MAX_SEATS ? "FULL" : `${seatsLeft} seats left`})
        </p>
        <p>
          <strong>Status for {student.name}:</strong>{" "}
          {missingPrereq ? (
            <span className="eligible-no">
              Not eligible: missing {missingPrereq}
            </span>
          ) : (
            <span className="eligible-ok">Eligible</span>
          )}
        </p>
        <Link href="/registration/courses" className="btn">
          Back to Courses
        </Link>
      </div>
    </div>
  );
}
