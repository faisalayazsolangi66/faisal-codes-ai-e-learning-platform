import { NextResponse } from "next/server";
import { readDb, writeDb, nextId } from "@/lib/store";

const FIELDS = ["name","email","city"];

export async function GET() {
  return NextResponse.json(readDb().students);
}

export async function POST(req) {
  const body = await req.json();
  const db = readDb();
  const row = { id: nextId(db.students) };
  for (const field of FIELDS) if (body[field] !== undefined) row[field] = body[field];
  db.students.push(row);
  writeDb(db);
  return NextResponse.json(row, { status: 201 });
}
