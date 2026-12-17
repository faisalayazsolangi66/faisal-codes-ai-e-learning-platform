import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

const FIELDS = ["courseId","title","order","durationMin","content"];

export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();
  const db = readDb();
  const row = db.lessons.find((r) => r.id === Number(id));
  if (!row) return NextResponse.json({ error: "not found" }, { status: 404 });
  for (const field of FIELDS) if (body[field] !== undefined) row[field] = body[field];
  writeDb(db);
  return NextResponse.json(row);
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  const db = readDb();
  const before = db.lessons.length;
  db.lessons = db.lessons.filter((r) => r.id !== Number(id));
  if (db.lessons.length === before)
    return NextResponse.json({ error: "not found" }, { status: 404 });
  db.progress = db.progress.filter((r) => r.lessonId !== Number(id));
  writeDb(db);
  return NextResponse.json({ ok: true });
}
