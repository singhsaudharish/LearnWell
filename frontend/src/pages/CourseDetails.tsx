
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
} from "lucide-react";

import { courses } from "@/data/courses";
import { Button } from "@/components/ui/button";
import CodePlayground from "@/components/course/CodePlayground";

const CourseDetails = () => {
  const { courseId } = useParams();

  const course = courses.find((item) => item._id === courseId);

  const [activeLesson, setActiveLesson] = useState({
    moduleIndex: 0,
    lessonIndex: 0,
  });

  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
  try {
    const saved = localStorage.getItem(`learnwell-progress-${courseId}`);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});
const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
const [quizSubmitted, setQuizSubmitted] = useState(false);

useEffect(() => {
  if (!courseId) return;

  localStorage.setItem(
    `learnwell-progress-${courseId}`,
    JSON.stringify(completedLessons)
  );
}, [courseId, completedLessons]);

  if (!course) {
    return (
      <div className="container py-24 text-center">
        <h1 className="text-3xl font-bold">Course Not Found</h1>
        <p className="mt-3 text-muted-foreground">
          This course may have been removed or the link is incorrect.
        </p>
        <Button asChild className="mt-6">
          <Link to="/courses">Browse Courses</Link>
        </Button>
      </div>
    );
  }

  const module = course.modules[activeLesson.moduleIndex];
  const lesson = module.lessons[activeLesson.lessonIndex];

  const lessonKey = `${activeLesson.moduleIndex}-${activeLesson.lessonIndex}`;
  const isCompleted = completedLessons.includes(lessonKey);

  const totalLessons = course.modules.reduce(
    (total, item) => total + item.lessons.length,
    0
  );

  const progress = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

  const markComplete = () => {
    if (!isCompleted) {
      setCompletedLessons((previous) => [...previous, lessonKey]);
    }
  };

 const selectLesson = (moduleIndex: number, lessonIndex: number) => {
  setActiveLesson({ moduleIndex, lessonIndex });
  setSelectedAnswer(null);
  setQuizSubmitted(false);
};
  return (
    <div className="container py-10 md:py-16">
      <Link
        to="/courses"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Courses
      </Link>

      <div className="mb-10 rounded-3xl border bg-card p-6 md:p-10">
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
            {course.category}
          </span>
          <span className="rounded-full bg-muted px-3 py-1">
            {course.level}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-muted px-3 py-1">
            <Clock className="h-4 w-4" />
            {course.duration}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-extrabold md:text-5xl">
          {course.title}
        </h1>

        <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
          {course.description}
        </p>
        {course.learningOutcomes && (
  <div className="mt-6 rounded-xl border border-cyan-500/20 bg-slate-900/60 p-6">
    <h2 className="mb-4 text-xl font-bold text-white">
      What You Will Learn
    </h2>

    <ul className="space-y-3">
      {course.learningOutcomes.map((outcome, index) => (
        <li
          key={index}
          className="flex items-start gap-3 text-slate-300"
        >
          <span className="text-cyan-400">✓</span>
          <span>{outcome}</span>
        </li>
      ))}
    </ul>
  </div>
)}
{course.finalProject && (
  <div className="mt-8 rounded-xl border border-purple-500/20 bg-slate-900/60 p-6">
    <h2 className="mb-3 text-xl font-bold text-white">
      Practical Final Project
    </h2>

    <h3 className="mb-2 text-lg font-semibold text-purple-400">
      {course.finalProject.title}
    </h3>

    <p className="mb-5 text-slate-300">
      {course.finalProject.description}
    </p>

    <h4 className="mb-3 font-semibold text-white">
      Project Requirements
    </h4>

    <ul className="space-y-3">
      {course.finalProject.requirements.map((requirement, index) => (
        <li
          key={index}
          className="flex items-start gap-3 text-slate-300"
        >
          <span className="text-purple-400">✓</span>
          <span>{requirement}</span>
        </li>
      ))}
    </ul>
  </div>
)}

        <p className="mt-4 text-sm">
          Instructor: <strong>{course.instructor}</strong>
        </p>

        <div className="mt-8">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-semibold">Your learning progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="h-fit rounded-2xl border bg-card p-5">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
            <BookOpen className="h-5 w-5 text-primary" />
            Course Content
          </h2>

          {course.modules.map((item, moduleIndex) => (
            <div key={item.title} className="mb-5">
              <h3 className="mb-3 text-sm font-bold">
                Module {moduleIndex + 1}: {item.title}
              </h3>

              <div className="space-y-2">
                {item.lessons.map((itemLesson, lessonIndex) => {
                  const key = `${moduleIndex}-${lessonIndex}`;
                  const selected =
                    activeLesson.moduleIndex === moduleIndex &&
                    activeLesson.lessonIndex === lessonIndex;

                  return (
                    <button
                      key={itemLesson.title}
                      onClick={() => selectLesson(moduleIndex, lessonIndex)}
                      className={`flex w-full items-center gap-2 rounded-lg p-3 text-left text-sm transition ${
                        selected
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted"
                      }`}
                    >
                      {completedLessons.includes(key) ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0" />
                      )}
                      {itemLesson.title}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        <main className="rounded-2xl border bg-card p-6 md:p-9">
          <p className="text-sm font-semibold text-primary">
            MODULE {activeLesson.moduleIndex + 1}
          </p>

          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            {lesson.title}
          </h2>

          <div className="mt-7 whitespace-pre-line leading-8 text-muted-foreground">
            {lesson.content}
          </div>
          <div className="mt-10 rounded-xl border border-cyan-500/20 bg-slate-900/60 p-6">
  <h2 className="mb-5 text-xl font-bold text-white">
    Frequently Asked Questions
  </h2>

  <div className="space-y-5">
    <div>
      <h3 className="font-semibold text-cyan-400">
        Is this course free?
      </h3>
      <p className="mt-2 text-slate-300">
        Yes. This course is currently available for free on Learn Well.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-cyan-400">
        Do I need prior experience?
      </h3>
      <p className="mt-2 text-slate-300">
        Check the course level before starting. Beginner courses are
        designed for learners who are new to the subject.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-cyan-400">
        Can I learn at my own pace?
      </h3>
      <p className="mt-2 text-slate-300">
        Yes. You can study the lessons at your own pace and revisit
        completed lessons whenever you need.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-cyan-400">
        Are quizzes included?
      </h3>
      <p className="mt-2 text-slate-300">
        Selected lessons include interactive quizzes to help you
        check your understanding.
      </p>
    </div>
  </div>
</div>

          {lesson.example && (
            <div className="mt-8">
              <h3 className="mb-3 flex items-center gap-2 font-bold">
                <Code2 className="h-5 w-5 text-primary" />
                Code Example
              </h3>
              <pre className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-7 text-green-300">
                <code>{lesson.example}</code>
              </pre>
            </div>
          )}

          {lesson.example && (
  <CodePlayground
    code={lesson.example}
    language={
      course._id === "html-css-foundations"
        ? "html-css"
        : course._id === "javascript-fundamentals"
          ? "javascript"
          : "python"
    }
  />
)}

          {lesson.exercise && (
            <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-5">
              <h3 className="font-bold">Practical Exercise</h3>
              <p className="mt-2 leading-7 text-muted-foreground">
                {lesson.exercise}
              </p>
            </div>
            
          )}

          {lesson.quiz && (
  <div className="mt-8 rounded-xl border border-primary/20 bg-card p-6">
    <h3 className="mb-4 text-xl font-bold">
      Knowledge Check
    </h3>

    <p className="mb-5 font-medium leading-7">
      {lesson.quiz.question}
    </p>

    <div className="space-y-3">
      {lesson.quiz.options.map((option, index) => (
        <button
          key={index}
          type="button"
          disabled={quizSubmitted}
          onClick={() => setSelectedAnswer(index)}
          aria-pressed={selectedAnswer === index}
          className={`w-full rounded-lg border p-4 text-left transition ${
            selectedAnswer === index
              ? "border-primary bg-primary/10"
              : "border-border hover:bg-muted"
          } ${
            quizSubmitted && index === lesson.quiz.correctAnswer
              ? "border-green-500 bg-green-500/10"
              : ""
          } ${
            quizSubmitted &&
            selectedAnswer === index &&
            selectedAnswer !== lesson.quiz.correctAnswer
              ? "border-red-500 bg-red-500/10"
              : ""
          }`}
        >
          <span className="mr-3 font-semibold">
            {String.fromCharCode(65 + index)}.
          </span>
          {option}
        </button>
      ))}
    </div>

    {!quizSubmitted ? (
      <Button
        className="mt-6"
        disabled={selectedAnswer === null}
        onClick={() => setQuizSubmitted(true)}
      >
        Submit Answer
      </Button>
    ) : (
      <div className="mt-6 rounded-lg bg-muted p-4">
        <p className="font-bold">
          {selectedAnswer === lesson.quiz.correctAnswer
            ? "Correct! Well done."
            : "Not quite. Try reviewing the lesson."}
        </p>

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {lesson.quiz.explanation}
        </p>

        <Button
          variant="outline"
          className="mt-4"
          onClick={() => {
            setSelectedAnswer(null);
            setQuizSubmitted(false);
          }}
        >
          Try Again
        </Button>
      </div>
    )}
  </div>
)}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Button
              variant="outline"
              disabled={
                activeLesson.moduleIndex === 0 &&
                activeLesson.lessonIndex === 0
              }
              onClick={() => {
                if (activeLesson.lessonIndex > 0) {
                  selectLesson(
                    activeLesson.moduleIndex,
                    activeLesson.lessonIndex - 1
                  );
                } else {
                  const previousModule = activeLesson.moduleIndex - 1;
                  selectLesson(
                    previousModule,
                    course.modules[previousModule].lessons.length - 1
                  );
                }
              }}
            >
              Previous Lesson
            </Button>

            <Button onClick={markComplete} disabled={isCompleted}>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              {isCompleted ? "Completed" : "Mark as Complete"}
            </Button>

            <Button
              disabled={
                activeLesson.moduleIndex === course.modules.length - 1 &&
                activeLesson.lessonIndex === module.lessons.length - 1
              }
              onClick={() => {
                if (activeLesson.lessonIndex < module.lessons.length - 1) {
                  selectLesson(
                    activeLesson.moduleIndex,
                    activeLesson.lessonIndex + 1
                  );
                } else {
                  selectLesson(activeLesson.moduleIndex + 1, 0);
                }
              }}
            >
              Next Lesson
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CourseDetails;
