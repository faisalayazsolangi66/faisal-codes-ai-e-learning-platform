import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

export async function DELETE(req, { params }) {
  const { id } = await params;
  const db = readDb();
  const row = db.enrolments.find((r) => r.id === Number(id));
  if (!row) return NextResponse.json({ error: "not found" }, { status: 404 });
  db.enrolments = db.enrolments.filter((r) => r.id !== Number(id));
  db.progress = db.progress.filter(
    (p) => !(p.studentId === row.studentId && p.courseId === row.courseId)
  );
  writeDb(db);
  return NextResponse.json({ ok: true });
}
