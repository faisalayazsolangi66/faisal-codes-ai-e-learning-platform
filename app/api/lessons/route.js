import { NextResponse } from "next/server";
import { readDb, writeDb, nextId } from "@/lib/store";

const FIELDS = ["courseId","title","order","durationMin","content"];

export async function GET() {
  return NextResponse.json(readDb().lessons);
}

export async function POST(req) {
  const body = await req.json();
  const db = readDb();
  const row = { id: nextId(db.lessons) };
  for (const field of FIELDS) if (body[field] !== undefined) row[field] = body[field];
  db.lessons.push(row);
  writeDb(db);
  return NextResponse.json(row, { status: 201 });
}
