import React from "react";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

const LandingPage = ({ onGetStarted, onExploreCourses }) => (
  <div>
    {/* Top bar */}
    <header className="flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-2 text-xl font-semibold">
        <span className="text-[hsl(var(--primary))]">🎓</span>
        <span>Disha Darshan</span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button className="px-5 py-2.5 text-base" onClick={onGetStarted}>Go to Dashboard</Button>
      </div>
    </header>

    {/* Hero */}
    <section className="px-6 pt-20 pb-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="mt-0 text-4xl md:text-6xl font-extrabold leading-tight">
          Discover Your Perfect <span className="text-[hsl(var(--primary))]">Career Path</span>
        </h1>
        <p className="mt-5 text-[hsl(var(--muted-foreground))] text-xl">
          Get personalized career guidance through AI-powered aptitude tests, explore detailed course information,
          connect with expert mentors, and make informed decisions about your future.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Button className="px-5 py-3 text-base" onClick={onGetStarted}>
            Get Started <span className="ml-1">→</span>
          </Button>
          <Button className="px-5 py-3 text-base" variant="secondary" onClick={onExploreCourses}>
            <span className="mr-1">▶</span> Explore Courses
          </Button>
        </div>
      </div>

      {/* Showcase placeholder */}
      <div className="max-w-5xl mx-auto mt-12">
        <Card className="p-8">
          <div className="rounded-xl min-h-[280px] grid place-items-center bg-[hsl(var(--muted))] border border-[hsl(var(--border))]">
            <div className="text-center">
              <div className="text-6xl">📊</div>
              <p className="mt-3 text-[hsl(var(--muted-foreground))]">Your personalized roadmap preview will appear here</p>
            </div>
          </div>
        </Card>
      </div>
    </section>

    {/* Features */}
    <section className="px-6 pb-16">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-semibold">Everything You Need for Career Success</h2>
        <p className="text-[hsl(var(--muted-foreground))] mt-2 text-lg">
          Our comprehensive platform provides all the tools and guidance you need to make informed decisions
          about your educational and career journey.
        </p>

        <div className="mt-8 grid gap-6 grid-cols-1 md:grid-cols-3">
          <Card className="text-left p-8 min-h-[220px]">
            <div className="flex items-center gap-4">
              <span className="text-4xl">🧠</span>
              <h3 className="mt-0 text-xl font-semibold">Course & Career Matching</h3>
            </div>
            <p className="mt-3 text-[hsl(var(--muted-foreground))] text-base">
              Take our comprehensive aptitude quiz powered by AI to discover courses and careers that match your
              interests, skills, and personality.
            </p>
          </Card>

          <Card className="text-left p-8 min-h-[220px]">
            <div className="flex items-center gap-4">
              <span className="text-4xl">🧭</span>
              <h3 className="mt-0 text-xl font-semibold">Career Path Explorer</h3>
            </div>
            <p className="mt-3 text-[hsl(var(--muted-foreground))] text-base">
              Explore detailed information about different careers, including salary ranges, growth prospects,
              required skills, and top companies.
            </p>
          </Card>

          <Card className="text-left p-8 min-h-[220px]">
            <div className="flex items-center gap-4">
              <span className="text-4xl">👥</span>
              <h3 className="mt-0 text-xl font-semibold">Expert Counselling</h3>
            </div>
            <p className="mt-3 text-[hsl(var(--muted-foreground))] text-base">
              Book one-on-one sessions with experienced career counselors and mentors who can provide personalized
              guidance for your future.
            </p>
          </Card>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="px-6 py-10 border-t border-[hsl(var(--border))]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[hsl(var(--muted-foreground))]">
        <div className="flex items-center gap-2 font-semibold">
          <span className="text-[hsl(var(--primary))]">🎓</span>
          <span>Disha Darshan</span>
        </div>
        <div className="flex items-center gap-6">
          <a className="hover:underline" href="#">Privacy Policy</a>
          <a className="hover:underline" href="#">Terms of Service</a>
          <a className="hover:underline" href="#">Contact Us</a>
        </div>
        <div>© {new Date().getFullYear()} Disha Darshan. All rights reserved.</div>
      </div>
    </footer>
  </div>
);

export default LandingPage;
