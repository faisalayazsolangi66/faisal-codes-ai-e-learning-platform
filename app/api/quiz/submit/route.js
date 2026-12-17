import { NextResponse } from "next/server";
import { readDb, writeDb, nextId } from "@/lib/store";

// POST { quizId, studentId, answers: [optionIndex, ...] }
// Scores instantly on the server and stores the attempt.
export async function POST(req) {
  const body = await req.json();
  const db = readDb();
  const quiz = db.quizzes.find((q) => q.id === Number(body.quizId));
  if (!quiz) return NextResponse.json({ error: "quiz not found" }, { status: 404 });
  const answers = Array.isArray(body.answers) ? body.answers : [];
  const results = quiz.questions.map((q, i) => ({
    questionId: q.id,
    yourAnswer: answers[i] ?? null,
    correctAnswer: q.answerIndex,
    correct: Number(answers[i]) === q.answerIndex,
  }));
  const score = results.filter((r) => r.correct).length;
  const total = quiz.questions.length;
  const percent = total ? Math.round((score / total) * 100) : 0;
  const attempt = {
    id: nextId(db.quizAttempts),
    quizId: quiz.id,
    courseId: quiz.courseId,
    studentId: Number(body.studentId) || null,
    score,
    total,
    percent,
    submittedAt: new Date().toISOString().slice(0, 10),
  };
  db.quizAttempts.push(attempt);
  writeDb(db);
  return NextResponse.json({ ...attempt, results });
}
