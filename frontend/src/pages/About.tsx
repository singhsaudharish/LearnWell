
import { BookOpen, Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold tracking-widest text-primary">
            ABOUT LEARN WELL
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-5xl">
            Learn Skills. Build Knowledge. Grow Your Future.
          </h1>

          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Learn Well is an educational platform designed to help
            learners develop practical knowledge in programming,
            computer science, and modern technology.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6">
            <BookOpen className="mb-4 h-8 w-8 text-primary" />
            <h2 className="mb-3 text-xl font-bold">What We Offer</h2>
            <p className="text-muted-foreground">
              Structured courses, programming tutorials, practical
              examples, exercises, and quizzes to support self-paced learning.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <Target className="mb-4 h-8 w-8 text-primary" />
            <h2 className="mb-3 text-xl font-bold">Our Mission</h2>
            <p className="text-muted-foreground">
              Our mission is to make technical education easier to
              understand and more accessible through clear explanations
              and practical learning activities.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <Users className="mb-4 h-8 w-8 text-primary" />
            <h2 className="mb-3 text-xl font-bold">Who Can Learn Here?</h2>
            <p className="text-muted-foreground">
              Beginners, students, and curious learners interested in
              programming, web development, and computer science can
              explore our educational resources.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <Lightbulb className="mb-4 h-8 w-8 text-primary" />
            <h2 className="mb-3 text-xl font-bold">Our Approach</h2>
            <p className="text-muted-foreground">
              We encourage learning through explanations, examples,
              exercises, knowledge checks, and independent projects.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-xl border p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold">
            Start Learning with Learn Well
          </h2>

          <p className="mb-6 text-muted-foreground">
            Explore our available courses and take the next step in
            developing your technical skills.
          </p>

          <a
            href="/courses"
            className="inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Explore Courses
          </a>
        </div>
      </section>
    </main>
  );
};

export default About;
