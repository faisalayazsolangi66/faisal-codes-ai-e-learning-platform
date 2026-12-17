import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

const FIELDS = ["title","instructor","category","price","published","description"];

export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();
  const db = readDb();
  const row = db.courses.find((r) => r.id === Number(id));
  if (!row) return NextResponse.json({ error: "not found" }, { status: 404 });
  for (const field of FIELDS) if (body[field] !== undefined) row[field] = body[field];
  writeDb(db);
  return NextResponse.json(row);
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  const db = readDb();
  const before = db.courses.length;
  db.courses = db.courses.filter((r) => r.id !== Number(id));
  if (db.courses.length === before)
    return NextResponse.json({ error: "not found" }, { status: 404 });
  // Remove everything that belonged to the course.
  db.lessons = db.lessons.filter((r) => r.courseId !== Number(id));
  db.enrolments = db.enrolments.filter((r) => r.courseId !== Number(id));
  db.progress = db.progress.filter((r) => r.courseId !== Number(id));
  db.quizzes = db.quizzes.filter((r) => r.courseId !== Number(id));
  db.quizAttempts = db.quizAttempts.filter((r) => r.courseId !== Number(id));
  writeDb(db);
  return NextResponse.json({ ok: true });
}
