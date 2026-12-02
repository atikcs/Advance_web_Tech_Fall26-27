"use client";

import { useState } from "react";
import {
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  student,
  type Course,
} from "../data";

type Message = {
  text: string;
  ok: boolean;
};

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  const left = MAX_SEATS - course.enrolled;

  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td>
        {course.enrolled >= MAX_SEATS ? (
          <span className="badge-full">FULL</span>
        ) : (
          <span className="badge-open">{left} seats left</span>
        )}
      </td>
      <td>
        <button
          type="button"
          className="btn-small"
          onClick={() => onTake(course)}
        >
          Take
        </button>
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
      <h2>Registered Courses</h2>
      <p>
        <strong>
          Total credits: {totalCredits} / {MAX_CREDITS}
        </strong>
      </p>

      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <div>
          {registered.map((c) => (
            <div key={c.code} className="reg-item">
              <div>
                <strong>{c.code}</strong> - {c.name} ({c.credits} cr)
              </div>
              <button
                type="button"
                className="btn-drop"
                onClick={() => onDrop(c.code)}
              >
                Drop
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(course: Course) {
    if (registered.some((c) => c.code === course.code)) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        ok: false,
      });
      return;
    }

    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        ok: false,
      });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        ok: false,
      });
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        ok: false,
      });
      return;
    }

    setCourses(
      courses.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setRegistered([...registered, { ...course, enrolled: course.enrolled + 1 }]);
    setMessage({
      text: `${course.code} registered successfully.`,
      ok: true,
    });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );
    setMessage({
      text: `${code} dropped.`,
      ok: true,
    });
  }

  return (
    <div>
      <div className="card">
        <strong>Student:</strong> {student.name} | <strong>ID:</strong>{" "}
        {student.id} | <strong>Completed:</strong>{" "}
        {student.completed.join(", ")}
      </div>

      <div className="register-layout">
        <div className="courses-col card">
          <h2>Offered Courses</h2>
          <table className="course-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Credits</th>
                <th>Prereq</th>
                <th>Seats</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <CourseRow
                  key={course.code}
                  course={course}
                  onTake={handleTake}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="side-col">
          <div
            className={
              message === null
                ? "msg-box"
                : message.ok
                  ? "msg-box msg-ok"
                  : "msg-box msg-err"
            }
          >
            {message === null
              ? "Click Take on a course to register."
              : message.text}
          </div>

          <RegisteredList
            registered={registered}
            totalCredits={totalCredits}
            onDrop={handleDrop}
          />
        </div>
      </div>
    </div>
  );
}
