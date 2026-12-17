import { NextResponse } from "next/server";
import { readDb, computeStats } from "@/lib/store";

export async function GET() {
  return NextResponse.json(computeStats(readDb()));
}
