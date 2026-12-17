import { NextResponse } from "next/server";
import { readDb, writeDb, nextId } from "@/lib/store";

const FIELDS = ["title","instructor","category","price","published","description"];

export async function GET() {
  return NextResponse.json(readDb().courses);
}

export async function POST(req) {
  const body = await req.json();
  const db = readDb();
  const row = { id: nextId(db.courses) };
  for (const field of FIELDS) if (body[field] !== undefined) row[field] = body[field];
  db.courses.push(row);
  writeDb(db);
  return NextResponse.json(row, { status: 201 });
}
