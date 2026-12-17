import { NextResponse } from "next/server";
import { readDb, writeDb, nextId } from "@/lib/store";

// Answers are never sent to the browser; scoring happens in /api/quiz/submit.
function publicQuiz(quiz) {
  return {
    ...quiz,
    questions: quiz.questions.map(({ answerIndex, ...q }) => q),
  };
}

export async function GET() {
  return NextResponse.json(readDb().quizzes.map(publicQuiz));
}

export async function POST(req) {
  const body = await req.json();
  const db = readDb();
  const row = {
    id: nextId(db.quizzes),
    courseId: Number(body.courseId),
    title: body.title || "Course quiz",
    questions: Array.isArray(body.questions) ? body.questions : [],
  };
  db.quizzes.push(row);
  writeDb(db);
  return NextResponse.json(publicQuiz(row), { status: 201 });
}
