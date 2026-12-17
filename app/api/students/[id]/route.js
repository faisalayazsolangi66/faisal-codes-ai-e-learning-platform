import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

const FIELDS = ["name","email","city"];

export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();
  const db = readDb();
  const row = db.students.find((r) => r.id === Number(id));
  if (!row) return NextResponse.json({ error: "not found" }, { status: 404 });
  for (const field of FIELDS) if (body[field] !== undefined) row[field] = body[field];
  writeDb(db);
  return NextResponse.json(row);
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  const db = readDb();
  const before = db.students.length;
  db.students = db.students.filter((r) => r.id !== Number(id));
  if (db.students.length === before)
    return NextResponse.json({ error: "not found" }, { status: 404 });
  db.enrolments = db.enrolments.filter((r) => r.studentId !== Number(id));
  db.progress = db.progress.filter((r) => r.studentId !== Number(id));
  db.quizAttempts = db.quizAttempts.filter((r) => r.studentId !== Number(id));
  writeDb(db);
  return NextResponse.json({ ok: true });
}
