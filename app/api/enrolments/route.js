import { NextResponse } from "next/server";
import { readDb, writeDb, nextId } from "@/lib/store";

export async function GET() {
  return NextResponse.json(readDb().enrolments);
}

export async function POST(req) {
  const body = await req.json();
  const db = readDb();
  const studentId = Number(body.studentId);
  const courseId = Number(body.courseId);
  const course = db.courses.find((c) => c.id === courseId);
  if (!db.students.some((s) => s.id === studentId) || !course)
    return NextResponse.json({ error: "student or course not found" }, { status: 404 });
  if (!course.published)
    return NextResponse.json({ error: "course is not published yet" }, { status: 400 });
  if (db.enrolments.some((e) => e.studentId === studentId && e.courseId === courseId))
    return NextResponse.json({ error: "already enrolled in this course" }, { status: 409 });
  const row = {
    id: nextId(db.enrolments),
    studentId,
    courseId,
    enrolledAt: body.enrolledAt || new Date().toISOString().slice(0, 10),
  };
  db.enrolments.push(row);
  writeDb(db);
  return NextResponse.json(row, { status: 201 });
}
