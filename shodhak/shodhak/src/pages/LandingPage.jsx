import React from "react";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";

const LandingPage = ({ onGetStarted, onExploreCourses }) => (
  <div>
    <header className="flex items-center justify-between p-4">
      <strong className="text-lg">Disha Darshan</strong>
      <Button onClick={onGetStarted}>Go to Dashboard</Button>
    </header>
    <div className="p-4 grid gap-4">
      <Card className="grid gap-4 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <h1 className="mt-0 text-2xl font-bold">Discover Your Path with Disha Darshan</h1>
          <p>
            A complete career and education guidance platform for Indian students. Take an aptitude quiz,
            explore courses and colleges, track deadlines, and get one-on-one mentoring.
          </p>
          <div className="flex gap-2">
            <Button onClick={onGetStarted}>Get Started</Button>
            <Button variant="secondary" onClick={onExploreCourses}>Explore Courses</Button>
          </div>
        </div>
        <div className="rounded-xl min-h-[220px] grid place-items-center bg-[linear-gradient(135deg,#e3f2fd,#e8f5e9)]">
          <span className="text-6xl">🎯</span>
        </div>
      </Card>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <h3 className="mt-0 font-semibold">Course & Career Matching</h3>
          <p>Take a quick quiz and get AI-style recommendations tailored to you.</p>
        </Card>
        <Card>
          <h3 className="mt-0 font-semibold">Career Path Explorer</h3>
          <p>Explore detailed course info, salary ranges, exams, and top companies.</p>
        </Card>
        <Card>
          <h3 className="mt-0 font-semibold">Expert Counselling</h3>
          <p>Book one-to-one sessions with experienced mentors across domains.</p>
        </Card>
      </div>
    </div>
    <footer className="p-4 text-center text-[hsl(var(--muted))]">
      © {new Date().getFullYear()} Disha Darshan • All rights reserved
    </footer>
  </div>
);

export default LandingPage;
