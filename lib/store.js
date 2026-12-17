import fs from "fs";
import path from "path";

// Simple JSON-file database so the demo runs with zero setup.
// Swap this module for Prisma / MongoDB / MySQL when you go to production.
const DB_PATH = path.join(process.cwd(), "data", "db.json");

function isoDaysFromNow(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function seed() {
  return {
    courses: [
      { id: 1, title: "Web Development with Next.js", instructor: "Faisal Ayaz", category: "Development", price: 4999, published: true, description: "Build and deploy real web apps with Next.js, APIs and AI assistance." },
      { id: 2, title: "English Speaking for Beginners", instructor: "Sara Khan", category: "Language", price: 2999, published: true, description: "Speak confidently in daily life, interviews and online meetings." },
      { id: 3, title: "Digital Marketing Basics", instructor: "Ahmed Raza", category: "Marketing", price: 3499, published: true, description: "Social media, ads and content that bring a small business real customers." },
      { id: 4, title: "Freelancing on Upwork", instructor: "Faisal Ayaz", category: "Business", price: 3999, published: false, description: "Draft course: profile, proposals and first clients. Not published yet." },
    ],
    lessons: [
      { id: 1, courseId: 1, title: "Welcome and course roadmap", order: 1, durationMin: 8, content: "What you will build, the tools you need, and how to get help." },
      { id: 2, courseId: 1, title: "Pages, routing and layouts", order: 2, durationMin: 18, content: "File-based routing, shared layouts and navigation in the App Router." },
      { id: 3, courseId: 1, title: "Building API routes", order: 3, durationMin: 22, content: "GET, POST, PUT and DELETE endpoints your screens can call." },
      { id: 4, courseId: 1, title: "Data, forms and validation", order: 4, durationMin: 20, content: "Store data safely, validate forms and show clear error messages." },
      { id: 5, courseId: 1, title: "Deploying your app live", order: 5, durationMin: 14, content: "Build for production and deploy so anyone can open your app." },
      { id: 6, courseId: 2, title: "Introductions that sound natural", order: 1, durationMin: 10, content: "Introduce yourself, your city and your work with confidence." },
      { id: 7, courseId: 2, title: "Daily routine vocabulary", order: 2, durationMin: 12, content: "Talk about your day from morning to night in simple sentences." },
      { id: 8, courseId: 2, title: "Asking questions politely", order: 3, durationMin: 11, content: "Questions for shops, offices and online meetings." },
      { id: 9, courseId: 2, title: "Interview practice", order: 4, durationMin: 16, content: "Answer common interview questions and talk about your skills." },
      { id: 10, courseId: 3, title: "Know your customer", order: 1, durationMin: 12, content: "Who buys from you, what they need, and where they spend time online." },
      { id: 11, courseId: 3, title: "Content that gets shared", order: 2, durationMin: 15, content: "Posts, reels and offers a small business can make every week." },
      { id: 12, courseId: 3, title: "Your first ad campaign", order: 3, durationMin: 18, content: "Budget, audience and creative for a first low-cost campaign." },
      { id: 13, courseId: 3, title: "Reading your results", order: 4, durationMin: 13, content: "Reach, clicks and sales: which numbers matter and what to change." },
      { id: 14, courseId: 4, title: "A profile clients trust", order: 1, durationMin: 12, content: "Headline, overview and portfolio pieces that win replies." },
      { id: 15, courseId: 4, title: "Proposals that get opened", order: 2, durationMin: 14, content: "Short, specific proposals focused on the client's problem." },
    ],
    students: [
      { id: 1, name: "Ayesha Khan", email: "ayesha@example.com", city: "Lahore" },
      { id: 2, name: "Bilal Ahmed", email: "bilal@example.com", city: "Karachi" },
      { id: 3, name: "Fatima Noor", email: "fatima@example.com", city: "Multan" },
      { id: 4, name: "Usman Tariq", email: "usman@example.com", city: "Rahim Yar Khan" },
      { id: 5, name: "Maryam Aslam", email: "maryam@example.com", city: "Islamabad" },
      { id: 6, name: "Hassan Ali", email: "hassan@example.com", city: "Faisalabad" },
    ],
    enrolments: [
      { id: 1, studentId: 1, courseId: 1, enrolledAt: isoDaysFromNow(-21) },
      { id: 2, studentId: 2, courseId: 1, enrolledAt: isoDaysFromNow(-18) },
      { id: 3, studentId: 3, courseId: 1, enrolledAt: isoDaysFromNow(-12) },
      { id: 4, studentId: 4, courseId: 1, enrolledAt: isoDaysFromNow(-6) },
      { id: 5, studentId: 3, courseId: 2, enrolledAt: isoDaysFromNow(-15) },
      { id: 6, studentId: 5, courseId: 2, enrolledAt: isoDaysFromNow(-9) },
      { id: 7, studentId: 6, courseId: 2, enrolledAt: isoDaysFromNow(-3) },
      { id: 8, studentId: 2, courseId: 3, enrolledAt: isoDaysFromNow(-10) },
      { id: 9, studentId: 6, courseId: 3, enrolledAt: isoDaysFromNow(-2) },
    ],
    // One row per completed lesson, per student.
    progress: [
      { id: 1, studentId: 1, courseId: 1, lessonId: 1, completedAt: isoDaysFromNow(-20) },
      { id: 2, studentId: 1, courseId: 1, lessonId: 2, completedAt: isoDaysFromNow(-19) },
      { id: 3, studentId: 1, courseId: 1, lessonId: 3, completedAt: isoDaysFromNow(-17) },
      { id: 4, studentId: 1, courseId: 1, lessonId: 4, completedAt: isoDaysFromNow(-15) },
      { id: 5, studentId: 1, courseId: 1, lessonId: 5, completedAt: isoDaysFromNow(-14) },
      { id: 6, studentId: 2, courseId: 1, lessonId: 1, completedAt: isoDaysFromNow(-17) },
      { id: 7, studentId: 2, courseId: 1, lessonId: 2, completedAt: isoDaysFromNow(-16) },
      { id: 8, studentId: 2, courseId: 1, lessonId: 3, completedAt: isoDaysFromNow(-13) },
      { id: 9, studentId: 3, courseId: 1, lessonId: 1, completedAt: isoDaysFromNow(-11) },
      { id: 10, studentId: 3, courseId: 1, lessonId: 2, completedAt: isoDaysFromNow(-10) },
      { id: 11, studentId: 4, courseId: 1, lessonId: 1, completedAt: isoDaysFromNow(-5) },
      { id: 12, studentId: 3, courseId: 2, lessonId: 6, completedAt: isoDaysFromNow(-14) },
      { id: 13, studentId: 3, courseId: 2, lessonId: 7, completedAt: isoDaysFromNow(-13) },
      { id: 14, studentId: 3, courseId: 2, lessonId: 8, completedAt: isoDaysFromNow(-11) },
      { id: 15, studentId: 3, courseId: 2, lessonId: 9, completedAt: isoDaysFromNow(-9) },
      { id: 16, studentId: 5, courseId: 2, lessonId: 6, completedAt: isoDaysFromNow(-8) },
      { id: 17, studentId: 5, courseId: 2, lessonId: 7, completedAt: isoDaysFromNow(-7) },
      { id: 18, studentId: 2, courseId: 3, lessonId: 10, completedAt: isoDaysFromNow(-9) },
      { id: 19, studentId: 2, courseId: 3, lessonId: 11, completedAt: isoDaysFromNow(-8) },
      { id: 20, studentId: 2, courseId: 3, lessonId: 12, completedAt: isoDaysFromNow(-6) },
      { id: 21, studentId: 6, courseId: 3, lessonId: 10, completedAt: isoDaysFromNow(-1) },
    ],
    quizzes: [
      {
        id: 1, courseId: 1, title: "Next.js checkpoint quiz",
        questions: [
          { id: 1, question: "In the Next.js App Router, what creates a route?", options: ["A folder with a page.js file", "A row in the database", "A CSS class", "An environment variable"], answerIndex: 0 },
          { id: 2, question: "Which HTTP method should create a new record?", options: ["GET", "POST", "HEAD", "OPTIONS"], answerIndex: 1 },
          { id: 3, question: "Why validate form data on the server too?", options: ["It makes pages prettier", "Browsers can be bypassed, so the API must check", "It removes the need for a database", "It speeds up images"], answerIndex: 1 },
        ],
      },
      {
        id: 2, courseId: 2, title: "English speaking checkpoint quiz",
        questions: [
          { id: 1, question: "Which sentence introduces your job naturally?", options: ["I am work a teacher", "I work as a teacher", "Me teacher working", "I working teacher am"], answerIndex: 1 },
          { id: 2, question: "What is the polite way to ask for help?", options: ["Give me that now", "You must help me", "Could you please help me?", "Help, quick"], answerIndex: 2 },
          { id: 3, question: "Which answer fits: 'What do you do every morning?'", options: ["I wake up at six and go for a walk", "Yesterday I slept late", "I will travel tomorrow", "She reads a book"], answerIndex: 0 },
        ],
      },
      {
        id: 3, courseId: 3, title: "Digital marketing checkpoint quiz",
        questions: [
          { id: 1, question: "What should you decide before running an ad?", options: ["The exact customer and offer", "The office paint colour", "The font of the invoice", "Nothing, just spend"], answerIndex: 0 },
          { id: 2, question: "Which number best shows an ad brought business?", options: ["Likes only", "Profile visits", "Sales or enquiries", "Follower count"], answerIndex: 2 },
          { id: 3, question: "A campaign gets clicks but no sales. First check?", options: ["The landing page and offer", "The weather", "Your logo size", "The day of the week"], answerIndex: 0 },
        ],
      },
      {
        id: 4, courseId: 4, title: "Freelancing checkpoint quiz",
        questions: [
          { id: 1, question: "What makes a proposal get opened?", options: ["Copying the same text to everyone", "Naming the client's exact problem", "Writing ten pages", "Asking for payment first"], answerIndex: 1 },
          { id: 2, question: "What belongs at the top of a freelancer profile?", options: ["A clear headline about the result you deliver", "Your school marks", "A list of hobbies", "Nothing"], answerIndex: 0 },
        ],
      },
    ],
    quizAttempts: [
      { id: 1, quizId: 1, courseId: 1, studentId: 1, score: 3, total: 3, percent: 100, submittedAt: isoDaysFromNow(-14) },
      { id: 2, quizId: 1, courseId: 1, studentId: 2, score: 2, total: 3, percent: 67, submittedAt: isoDaysFromNow(-12) },
      { id: 3, quizId: 2, courseId: 2, studentId: 3, score: 3, total: 3, percent: 100, submittedAt: isoDaysFromNow(-9) },
      { id: 4, quizId: 3, courseId: 3, studentId: 2, score: 2, total: 3, percent: 67, submittedAt: isoDaysFromNow(-5) },
    ],
  };
}

export function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    const db = seed();
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
    return db;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

export function writeDb(db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

export function nextId(rows) {
  return rows.reduce((max, r) => Math.max(max, r.id), 0) + 1;
}

export function courseLessons(db, courseId) {
  return db.lessons
    .filter((l) => l.courseId === Number(courseId))
    .sort((a, b) => a.order - b.order);
}

export function progressPercent(db, studentId, courseId) {
  const lessons = courseLessons(db, courseId);
  if (!lessons.length) return 0;
  const done = db.progress.filter(
    (p) => p.studentId === Number(studentId) && p.courseId === Number(courseId)
  ).length;
  return Math.round((done / lessons.length) * 100);
}

export function computeStats(db) {
  const perCourse = db.courses.map((course) => {
    const enrolled = db.enrolments.filter((e) => e.courseId === course.id);
    const completionRate = enrolled.length
      ? Math.round(
          enrolled.reduce((s, e) => s + progressPercent(db, e.studentId, course.id), 0) /
            enrolled.length
        )
      : 0;
    const attempts = db.quizAttempts.filter((a) => a.courseId === course.id);
    return {
      courseId: course.id,
      title: course.title,
      published: course.published,
      lessons: courseLessons(db, course.id).length,
      students: enrolled.length,
      completionRate,
      quizAttempts: attempts.length,
      avgQuizScore: attempts.length
        ? Math.round(attempts.reduce((s, a) => s + a.percent, 0) / attempts.length)
        : null,
    };
  });
  const published = perCourse.filter((c) => c.published);
  const recentEnrolments = [...db.enrolments]
    .sort((a, b) => b.enrolledAt.localeCompare(a.enrolledAt) || b.id - a.id)
    .slice(0, 5)
    .map((e) => ({
      ...e,
      studentName: db.students.find((s) => s.id === e.studentId)?.name || "—",
      courseTitle: db.courses.find((c) => c.id === e.courseId)?.title || "—",
    }));
  return {
    totalCourses: db.courses.length,
    publishedCourses: db.courses.filter((c) => c.published).length,
    draftCourses: db.courses.filter((c) => !c.published).length,
    totalLessons: db.lessons.length,
    totalStudents: db.students.length,
    totalEnrolments: db.enrolments.length,
    quizAttempts: db.quizAttempts.length,
    averageCompletion: published.length
      ? Math.round(published.reduce((s, c) => s + c.completionRate, 0) / published.length)
      : 0,
    perCourse,
    recentEnrolments,
  };
}
