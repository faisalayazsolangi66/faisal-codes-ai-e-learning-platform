"use client";

import { useCallback, useEffect, useState } from "react";

const money = (n) => "Rs " + Number(n || 0).toLocaleString("en-PK");

async function api(path, options) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
  return res.json();
}

export default function Home() {
  const [data, setData] = useState(null);
  const [studentId, setStudentId] = useState(1); // "act as" this student
  const [manageCourseId, setManageCourseId] = useState(1);
  const [playerCourseId, setPlayerCourseId] = useState(1);
  const [openLessonId, setOpenLessonId] = useState(null);
  const [quizId, setQuizId] = useState(1);
  const [answers, setAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [message, setMessage] = useState("");
  const [course, setCourse] = useState({ title: "", instructor: "", category: "", price: "" });
  const [lesson, setLesson] = useState({ title: "", durationMin: "", content: "" });
  const [student, setStudent] = useState({ name: "", email: "", city: "" });

  const load = useCallback(async () => {
    const [courses, lessons, students, enrolments, progress, quizzes, stats] =
      await Promise.all([
        api("/api/courses"), api("/api/lessons"), api("/api/students"),
        api("/api/enrolments"), api("/api/progress"), api("/api/quizzes"),
        api("/api/stats"),
      ]);
    setData({ courses, lessons, students, enrolments, progress, quizzes, stats });
  }, []);

  useEffect(() => { load(); }, [load]);

  if (!data) return <main className="wrap"><p>Loading e-learning platform…</p></main>;
  const { courses, lessons, students, enrolments, progress, quizzes, stats } = data;
  const courseById = (id) => courses.find((c) => c.id === Number(id));
  const studentName = (id) => students.find((s) => s.id === Number(id))?.name || "—";
  const lessonsOf = (courseId) =>
    lessons.filter((l) => l.courseId === Number(courseId)).sort((a, b) => a.order - b.order);
  const isDone = (sid, lessonId) =>
    progress.some((p) => p.studentId === Number(sid) && p.lessonId === lessonId);
  const percentOf = (sid, courseId) => {
    const rows = lessonsOf(courseId);
    if (!rows.length) return 0;
    return Math.round((rows.filter((l) => isDone(sid, l.id)).length / rows.length) * 100);
  };
  const myEnrolments = enrolments.filter((e) => e.studentId === Number(studentId));
  const playerLessons = lessonsOf(playerCourseId);
  const openLesson = playerLessons.find((l) => l.id === openLessonId) || playerLessons[0];
  const quiz = quizzes.find((q) => q.id === Number(quizId)) || quizzes[0];

  const act = async (fn, okMessage) => {
    try {
      await fn();
      setMessage(okMessage || "");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const addCourse = (e) => {
    e.preventDefault();
    act(async () => {
      await api("/api/courses", { method: "POST", body: JSON.stringify({
        ...course, price: Number(course.price) || 0, published: false,
        description: "New course — add lessons, then publish it." }) });
      setCourse({ title: "", instructor: "", category: "", price: "" });
    }, "Course created as a draft. Add lessons below, then publish it.");
  };
  const togglePublish = (c) =>
    act(() => api(`/api/courses/${c.id}`, { method: "PUT",
      body: JSON.stringify({ published: !c.published }) }),
      c.published ? "Course unpublished (back to draft)." : "Course published — students can enrol now.");
  const addLesson = (e) => {
    e.preventDefault();
    const rows = lessonsOf(manageCourseId);
    act(async () => {
      await api("/api/lessons", { method: "POST", body: JSON.stringify({
        courseId: Number(manageCourseId), title: lesson.title,
        order: rows.length + 1, durationMin: Number(lesson.durationMin) || 10,
        content: lesson.content || "Lesson notes go here." }) });
      setLesson({ title: "", durationMin: "", content: "" });
    }, "Lesson added at the end of the course.");
  };
  const moveLesson = (rows, index, dir) => {
    const other = rows[index + dir];
    if (!other) return;
    act(async () => {
      await api(`/api/lessons/${rows[index].id}`, { method: "PUT",
        body: JSON.stringify({ order: other.order }) });
      await api(`/api/lessons/${other.id}`, { method: "PUT",
        body: JSON.stringify({ order: rows[index].order }) });
    });
  };
  const enrol = (courseId) =>
    act(() => api("/api/enrolments", { method: "POST",
      body: JSON.stringify({ studentId: Number(studentId), courseId }) }),
      "Enrolled. The course is now in My courses below.");
  const toggleLesson = (l) =>
    act(() => api("/api/progress", { method: "POST", body: JSON.stringify({
      studentId: Number(studentId), courseId: Number(playerCourseId),
      lessonId: l.id, completed: !isDone(studentId, l.id) }) }));
  const addStudent = (e) => {
    e.preventDefault();
    act(async () => {
      const row = await api("/api/students", { method: "POST", body: JSON.stringify(student) });
      setStudent({ name: "", email: "", city: "" });
      setStudentId(row.id);
    }, "Student added — you are now acting as them.");
  };
  const submitQuiz = () =>
    act(async () => {
      const result = await api("/api/quiz/submit", { method: "POST", body: JSON.stringify({
        quizId: quiz.id, studentId: Number(studentId),
        answers: quiz.questions.map((q) => answers[q.id] ?? -1) }) });
      setQuizResult(result);
    });
  const remove = (kind, id) => act(() => api(`/api/${kind}/${id}`, { method: "DELETE" }));

  return (
    <main className="wrap">
      <header>
        <h1>E-Learning Platform</h1>
        <p>Courses, lessons, enrolments, progress and quizzes — built with AI. Teach online without WhatsApp groups and spreadsheets.</p>
      </header>
      {message && <p className="badge published" style={{ marginBottom: 16 }}>{message}</p>}

      <div className="cards">
        <div className="card"><div className="label">Published courses</div><div className="value">{stats.publishedCourses}</div></div>
        <div className="card"><div className="label">Draft courses</div><div className="value">{stats.draftCourses}</div></div>
        <div className="card"><div className="label">Lessons</div><div className="value">{stats.totalLessons}</div></div>
        <div className="card"><div className="label">Students</div><div className="value">{stats.totalStudents}</div></div>
        <div className="card"><div className="label">Enrolments</div><div className="value">{stats.totalEnrolments}</div></div>
        <div className="card"><div className="label">Average completion</div><div className="value">{stats.averageCompletion}%</div></div>
      </div>

      <section>
        <h2>Course catalogue</h2>
        <div className="course-grid">
          {courses.map((c) => {
            const row = stats.perCourse.find((p) => p.courseId === c.id);
            const enrolled = myEnrolments.some((e) => e.courseId === c.id);
            return (
              <div className="course" key={c.id}>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <p>{c.instructor} · {c.category} · {money(c.price)}<br />
                  {row?.lessons} lessons · {row?.students} students</p>
                <span className={`badge ${c.published ? "published" : "draft"}`}>
                  {c.published ? "Published" : "Draft"}
                </span>{" "}
                <div className="form" style={{ marginTop: 10, marginBottom: 0 }}>
                  {c.published && !enrolled && (
                    <button onClick={() => enrol(c.id)}>Enrol as {studentName(studentId)}</button>
                  )}
                  {enrolled && <span className="badge done">Enrolled · {percentOf(studentId, c.id)}% done</span>}
                  <button className="ghost" onClick={() => togglePublish(c)}>
                    {c.published ? "Unpublish" : "Publish"}
                  </button>
                  <button className="ghost" onClick={() => remove("courses", c.id)}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
        <form className="form" onSubmit={addCourse} style={{ marginTop: 16 }}>
          <input required placeholder="New course title" value={course.title} onChange={(e) => setCourse({ ...course, title: e.target.value })} style={{ minWidth: 220 }} />
          <input placeholder="Instructor" value={course.instructor} onChange={(e) => setCourse({ ...course, instructor: e.target.value })} />
          <input placeholder="Category" value={course.category} onChange={(e) => setCourse({ ...course, category: e.target.value })} />
          <input type="number" min="0" placeholder="Price (Rs)" value={course.price} onChange={(e) => setCourse({ ...course, price: e.target.value })} />
          <button type="submit">Create draft course</button>
        </form>
      </section>

      <section>
        <h2>Courses &amp; lessons — ordering</h2>
        <div className="form">
          <select value={manageCourseId} onChange={(e) => setManageCourseId(e.target.value)}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
        {lessonsOf(manageCourseId).map((l, i, rows) => (
          <div className="lesson-row" key={l.id}>
            <b>{l.order}.</b>
            <span className="grow">{l.title} <span className="muted">· {l.durationMin} min</span></span>
            <button className="ghost" onClick={() => moveLesson(rows, i, -1)}>↑ Up</button>
            <button className="ghost" onClick={() => moveLesson(rows, i, 1)}>↓ Down</button>
            <button className="ghost" onClick={() => remove("lessons", l.id)}>Delete</button>
          </div>
        ))}
        <form className="form" onSubmit={addLesson} style={{ marginTop: 14 }}>
          <input required placeholder="Lesson title" value={lesson.title} onChange={(e) => setLesson({ ...lesson, title: e.target.value })} style={{ minWidth: 240 }} />
          <input type="number" min="1" placeholder="Minutes" value={lesson.durationMin} onChange={(e) => setLesson({ ...lesson, durationMin: e.target.value })} />
          <input placeholder="Lesson notes / video link" value={lesson.content} onChange={(e) => setLesson({ ...lesson, content: e.target.value })} style={{ minWidth: 220 }} />
          <button type="submit">Add lesson</button>
        </form>
      </section>

      <section>
        <h2>Student view — enrolment &amp; my courses</h2>
        <div className="form">
          <label>Act as student:{" "}
            <select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
              {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.city})</option>)}
            </select>
          </label>
        </div>
        <table>
          <thead><tr><th>My course</th><th>Enrolled</th><th>Progress</th><th></th><th></th></tr></thead>
          <tbody>
            {myEnrolments.map((e) => (
              <tr key={e.id}>
                <td><b>{courseById(e.courseId)?.title}</b></td>
                <td>{e.enrolledAt}</td>
                <td><div className="bar"><div style={{ width: `${percentOf(studentId, e.courseId)}%` }} /></div></td>
                <td>{percentOf(studentId, e.courseId)}%</td>
                <td>
                  <button className="ghost" onClick={() => { setPlayerCourseId(e.courseId); setOpenLessonId(null); }}>Open lessons</button>{" "}
                  <button className="ghost" onClick={() => remove("enrolments", e.id)}>Leave</button>
                </td>
              </tr>
            ))}
            {!myEnrolments.length && (
              <tr><td colSpan="5" className="muted">No courses yet — enrol from the catalogue above.</td></tr>
            )}
          </tbody>
        </table>
        <form className="form" onSubmit={addStudent} style={{ marginTop: 16 }}>
          <input required placeholder="New student name" value={student.name} onChange={(e) => setStudent({ ...student, name: e.target.value })} />
          <input placeholder="Email" value={student.email} onChange={(e) => setStudent({ ...student, email: e.target.value })} />
          <input placeholder="City" value={student.city} onChange={(e) => setStudent({ ...student, city: e.target.value })} />
          <button type="submit">Sign up student</button>
        </form>
      </section>

      <section>
        <h2>Lesson player &amp; progress</h2>
        <div className="form">
          <select value={playerCourseId} onChange={(e) => { setPlayerCourseId(e.target.value); setOpenLessonId(null); }}>
            {courses.filter((c) => c.published).map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
          <span className="muted">{studentName(studentId)} is {percentOf(studentId, playerCourseId)}% through this course</span>
        </div>
        <div className="bar" style={{ marginBottom: 14 }}>
          <div style={{ width: `${percentOf(studentId, playerCourseId)}%` }} />
        </div>
        {openLesson && (
          <div className="player">
            <h3>{openLesson.order}. {openLesson.title}</h3>
            <p className="muted">{openLesson.durationMin} min · {courseById(playerCourseId)?.title}</p>
            <p>{openLesson.content}</p>
            <button onClick={() => toggleLesson(openLesson)}>
              {isDone(studentId, openLesson.id) ? "✓ Completed — mark incomplete" : "Mark lesson complete"}
            </button>
          </div>
        )}
        {playerLessons.map((l) => (
          <div className="lesson-row" key={l.id}>
            <span>{isDone(studentId, l.id) ? "✅" : "⬜"}</span>
            <span className="grow"><b>{l.order}.</b> {l.title} <span className="muted">· {l.durationMin} min</span></span>
            <button className="ghost" onClick={() => setOpenLessonId(l.id)}>Open</button>
            <button className="ghost" onClick={() => toggleLesson(l)}>
              {isDone(studentId, l.id) ? "Undo" : "Mark complete"}
            </button>
          </div>
        ))}
      </section>

      <section>
        <h2>Quiz — instant score</h2>
        <div className="form">
          <select value={quiz?.id || ""} onChange={(e) => { setQuizId(e.target.value); setAnswers({}); setQuizResult(null); }}>
            {quizzes.map((q) => (
              <option key={q.id} value={q.id}>{q.title} ({courseById(q.courseId)?.title})</option>
            ))}
          </select>
          <span className="muted">Answering as {studentName(studentId)}</span>
        </div>
        {quiz?.questions.map((q, qi) => (
          <div className="quiz-q" key={q.id}>
            <p>{qi + 1}. {q.question}</p>
            {q.options.map((option, oi) => (
              <label key={oi}>
                <input type="radio" name={`q-${quiz.id}-${q.id}`}
                  checked={answers[q.id] === oi}
                  onChange={() => setAnswers({ ...answers, [q.id]: oi })} />{" "}
                {option}
                {quizResult && quizResult.results[qi]?.correctAnswer === oi && " ✓"}
              </label>
            ))}
          </div>
        ))}
        <button onClick={submitQuiz}>Submit quiz</button>
        {quizResult && (
          <p className="score">You scored {quizResult.score} / {quizResult.total} — {quizResult.percent}%</p>
        )}
      </section>

      <section>
        <h2>Instructor dashboard</h2>
        <table>
          <thead><tr><th>Course</th><th>Status</th><th>Lessons</th><th>Students</th><th>Completion rate</th><th></th><th>Quiz attempts</th><th>Avg quiz score</th></tr></thead>
          <tbody>
            {stats.perCourse.map((row) => (
              <tr key={row.courseId}>
                <td><b>{row.title}</b></td>
                <td><span className={`badge ${row.published ? "published" : "draft"}`}>{row.published ? "Published" : "Draft"}</span></td>
                <td>{row.lessons}</td>
                <td>{row.students}</td>
                <td>{row.completionRate}%</td>
                <td><div className="bar"><div style={{ width: `${row.completionRate}%` }} /></div></td>
                <td>{row.quizAttempts}</td>
                <td>{row.avgQuizScore === null ? "—" : `${row.avgQuizScore}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 style={{ marginTop: 20 }}>Recent enrolments</h3>
        <table>
          <thead><tr><th>Student</th><th>Course</th><th>Enrolled</th></tr></thead>
          <tbody>
            {stats.recentEnrolments.map((e) => (
              <tr key={e.id}><td><b>{e.studentName}</b></td><td>{e.courseTitle}</td><td>{e.enrolledAt}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer>Starter project from Faisal Codes AI long video #7 — swap data/db.json for a real database before production use.</footer>
    </main>
  );
}
