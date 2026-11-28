import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Award, TrendingUp, Star, CheckCircle, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-illustration.jpg";




const features = [
  {
    title: "Structured Lessons",
    description:
      "Learn programming concepts through organized courses, modules, and step-by-step lessons.",
    icon: BookOpen,
  },
  {
    title: "Self-Paced Learning",
    description:
      "Study at your own pace and revisit lesson materials whenever you need to practice.",
    icon: Award,
  },
  {
    title: "Knowledge Checks",
    description:
      "Test your understanding with interactive quizzes and explanations in supported lessons.",
    icon: Users,
  },
  {
    title: "Practical Projects",
    description:
      "Apply what you learn through course projects designed to build practical programming skills.",
    icon: TrendingUp,
  },
];

const categories = [
  {
    name: "HTML & CSS",
    description: "Learn webpage structure, HTML elements, and CSS styling.",
    to: "/courses/html-css-foundations",
  },
  {
    name: "JavaScript",
    description: "Understand programming fundamentals and interactive web development.",
    to: "/courses/javascript-fundamentals",
  },
  {
    name: "Python Programming",
    description: "Practice Python syntax, functions, data types, and problem-solving.",
    to: "/courses/python-programming",
  },
  {
    name: "Data Structures & Algorithms",
    description: "Explore essential data structures and algorithmic problem-solving.",
    to: "/courses/dsa-fundamentals",
  },
];
const Index = () => {
  return (
    <div className="flex flex-col">
      
{/* Hero */}
<section className="relative overflow-hidden bg-secondary py-16 md:py-24">
  <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
    <div className="animate-fade-in">
      <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
        🎓 Start Learning Today
      </span>

      <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-foreground md:text-5xl lg:text-6xl">
        Build Your Skills With{" "}
        <span className="text-primary">Practical Learning</span>
      </h1>

      <p className="mt-4 max-w-lg text-lg text-muted-foreground">
        Explore free programming courses in HTML, CSS, JavaScript, Python,
        and data structures. Learn concepts through structured lessons,
        knowledge checks, and practical projects.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link to="/courses">
          <Button size="lg">
            Explore Courses <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>

        <Link to="/courses">
          <Button variant="outline" size="lg">
            Start Learning Free
          </Button>
        </Link>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <CheckCircle className="h-4 w-4 text-accent" />
        <span>Free courses available</span>
        <span className="mx-2">•</span>
        <CheckCircle className="h-4 w-4 text-accent" />
        <span>Learn at your own pace</span>
      </div>
    </div>

    <div className="animate-scale-in">
      <img
        src={heroImage}
        alt="Illustration representing online programming education"
        className="mx-auto w-full max-w-2xl rounded-2xl shadow-2xl"
        width={1024}
        height={768}
      />
    </div>
  </div>
</section>

      

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
              Why Choose <span className="text-primary">LearnWell</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              We provide everything you need to succeed in your learning journey.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary">
                  <f.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
{/* Categories */}
<section className="bg-secondary py-16 md:py-24">
  <div className="container">
    <div className="text-center">
      <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
        Browse by Category
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
        Explore our programming courses and build practical skills step by step.
      </p>
    </div>

    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((c) => (
        <Link
          key={c.name}
          to={c.to}
          className="group flex flex-col justify-between rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-md"
        >
          <div>
            <h3 className="font-heading font-bold text-foreground">
              {c.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {c.description}
            </p>
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm font-medium text-primary">
            Explore Course
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>

     

      
{/* CTA */}
<section className="bg-primary py-16 md:py-24">
  <div className="container text-center">
    <h2 className="font-heading text-3xl font-bold text-primary-foreground md:text-4xl">
      Take the Next Step in Your Learning Journey
    </h2>

    <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
      Choose a course, explore structured lessons, practice programming
      concepts, and build projects to strengthen your skills. Start learning
      with Learn Well today — it's free!
    </p>

    <div className="mt-8 flex flex-wrap justify-center gap-4">
      <Link to="/courses">
        <Button
          variant="outline"
          size="lg"
          className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
        >
          Browse Courses
        </Button>
      </Link>
    </div>
  </div>
</section>

    </div>
  );
};

export default Index;
