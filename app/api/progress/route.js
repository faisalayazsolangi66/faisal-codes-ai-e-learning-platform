import { NextResponse } from "next/server";
import { readDb, writeDb, nextId, progressPercent } from "@/lib/store";

export async function GET() {
  return NextResponse.json(readDb().progress);
}

// POST { studentId, courseId, lessonId, completed } marks a lesson
// complete (completed: true) or incomplete (completed: false).
export async function POST(req) {
  const body = await req.json();
  const db = readDb();
  const studentId = Number(body.studentId);
  const courseId = Number(body.courseId);
  const lessonId = Number(body.lessonId);
  const lesson = db.lessons.find((l) => l.id === lessonId && l.courseId === courseId);
  if (!lesson) return NextResponse.json({ error: "lesson not found" }, { status: 404 });
  if (!db.enrolments.some((e) => e.studentId === studentId && e.courseId === courseId))
    return NextResponse.json({ error: "student is not enrolled in this course" }, { status: 400 });
  const existing = db.progress.find(
    (p) => p.studentId === studentId && p.lessonId === lessonId
  );
  if (body.completed && !existing) {
    db.progress.push({
      id: nextId(db.progress),
      studentId,
      courseId,
      lessonId,
      completedAt: new Date().toISOString().slice(0, 10),
    });
  }
  if (!body.completed && existing) {
    db.progress = db.progress.filter((p) => p.id !== existing.id);
  }
  writeDb(db);
  return NextResponse.json({
    studentId,
    courseId,
    lessonId,
    completed: Boolean(body.completed),
    progressPercent: progressPercent(db, studentId, courseId),
  });
}
