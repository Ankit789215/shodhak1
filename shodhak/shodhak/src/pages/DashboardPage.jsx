
import React from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Chatbot from "../components/Chatbot.jsx";

const QuickLinkCard = ({ icon, title, description, cta, onClick }) => (
  <Card className="p-6 h-full transition-transform hover:-translate-y-0.5">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl grid place-items-center bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] text-lg">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="m-0 text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-[hsl(var(--muted))]">{description}</p>
        <Button className="mt-3 w-full" onClick={onClick}>{cta}</Button>
      </div>
    </div>
  </Card>
);

const DashboardPage = ({ onQuickLink, recommendations }) => (
  <div className="space-y-10 md:space-y-14">
    {/* Welcome / Hero */}
    <Card className="p-6 md:p-8 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--primary)/0.10)] to-transparent pointer-events-none" />
      <div className="relative">
        <span className="inline-flex items-center gap-2 text-xs md:text-sm text-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.10)] px-3 py-1 rounded-full border border-[hsl(var(--border))]">
          ✨ Your personalized dashboard
        </span>
        <h1 className="m-0 mt-3 text-3xl md:text-4xl font-extrabold">Welcome back, Rahul! <span>👋</span></h1>
        <p className="mt-2 text-[hsl(var(--muted))] text-sm md:text-base">Continue your journey to discover the perfect career path</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button onClick={() => onQuickLink?.("quiz")}>Start Career Quiz</Button>
          <Button variant="secondary" onClick={() => onQuickLink?.("courses")}>Explore Courses</Button>
        </div>
      </div>
    </Card>

    {/* Profile completion */}
    <Card className="p-6 md:p-8">
      <h2 className="m-0 text-xl md:text-2xl font-semibold">Your Profile</h2>
      <div className="mt-4 flex items-center justify-between text-sm md:text-base">
        <span className="font-medium">Profile Completion</span>
        <span className="text-[hsl(var(--muted))]">75%</span>
      </div>
      <div className="mt-3 h-3 bg-[hsl(var(--border))] rounded-full overflow-hidden">
        <div className="h-full w-[75%] bg-[hsl(var(--primary))] rounded-full" />
      </div>
      <p className="mt-3 text-[hsl(var(--muted))]">Complete your profile to get more personalized recommendations</p>

      {/* Quick stats */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--bg))] p-3">
          <div className="text-[hsl(var(--muted))] text-xs">Saved Courses</div>
          <div className="text-lg font-semibold">8</div>
        </div>
        <div className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--bg))] p-3">
          <div className="text-[hsl(var(--muted))] text-xs">Sessions Booked</div>
          <div className="text-lg font-semibold">2</div>
        </div>
        <div className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--bg))] p-3">
          <div className="text-[hsl(var(--muted))] text-xs">Upcoming Deadlines</div>
          <div className="text-lg font-semibold">3</div>
        </div>
      </div>
    </Card>

    {/* Quick Links */}
    <section className="space-y-2 md:space-y-3">
      <div className="flex items-end justify-between">
        <h2 className="m-0 text-xl md:text-2xl font-semibold">Quick Links</h2>
        <p className="m-0 text-xs md:text-sm text-[hsl(var(--muted))]">Jump to popular actions</p>
      </div>
      <div className="grid gap-10 grid-cols-1 md:grid-cols-2 xl:grid-cols-4 auto-rows-fr">
        <QuickLinkCard
          icon="🧠"
          title="Career Tests"
          description="Discover your ideal career path"
          cta="Take Quiz"
          onClick={() => onQuickLink("quiz")}
        />
        <QuickLinkCard
          icon="📘"
          title="Courses"
          description="Explore courses and career options"
          cta="Browse"
          onClick={() => onQuickLink("courses")}
        />
        <QuickLinkCard
          icon="👩‍🏫"
          title="Counselling"
          description="Book session with expert mentors"
          cta="Book Now"
          onClick={() => onQuickLink("counselling")}
        />
        <QuickLinkCard
          icon="📈"
          title="Progress Tracker"
          description="Track your learning journey"
          cta="View Progress"
          onClick={() => onQuickLink("timeline")}
        />
      </div>
    </section>

    {/* AI sections */}
    <section className="grid gap-10 grid-cols-1 xl:grid-cols-3">
      <Card className="p-6 md:p-8 xl:col-span-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="m-0 text-xl md:text-2xl font-semibold">AI-Powered Recommendations</h2>
            <p className="mt-2 text-sm md:text-base text-[hsl(var(--muted))]">
              Personalized suggestions based on your profile and interests
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="m-0 text-base md:text-lg font-semibold">Recommended Courses</h3>
            <div className="mt-3 flex flex-wrap gap-2 md:gap-3">
              {(recommendations?.courses ?? ["Computer Science Engineering", "Data Science", "Artificial Intelligence"]).map((c, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--primary)/0.08)] text-[hsl(var(--fg))] px-3 py-1.5 text-sm md:text-base border border-[hsl(var(--border))]"
                >
                  {c} <span className="opacity-60">↗</span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="m-0 text-base md:text-lg font-semibold">Career Paths</h3>
            <div className="mt-3 flex flex-wrap gap-2 md:gap-3">
              {(recommendations?.careers ?? ["Software Developer", "Data Scientist", "Machine Learning Engineer"]).map((c, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--card))] text-[hsl(var(--fg))] px-3 py-1.5 text-sm md:text-base border border-[hsl(var(--border))]"
                >
                  {c} <span className="opacity-60">↗</span>
                </span>
              ))}
            </div>
          </div>

          <p className="text-[hsl(var(--muted))] text-sm md:text-base">
            {recommendations?.reasoning ??
              "Based on your interests in technology and problem-solving, these tech-focused paths align well with your aptitude profile."}
          </p>

          <Button className="mt-2" onClick={() => onQuickLink?.("quiz")}>
            Get Detailed Career Analysis
          </Button>
        </div>
      </Card>

      <Card className="p-0 overflow-hidden xl:col-span-3">
        <div className="p-5 md:p-6 border-b border-[hsl(var(--border))]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <h2 className="m-0 text-xl md:text-2xl font-semibold">AI Career Assistant - Disha</h2>
            </div>
            <p className="m-0 hidden md:block text-sm text-[hsl(var(--muted))]">Ask about exams, eligibility, careers, or colleges</p>
          </div>
        </div>
        <div className="p-4 md:p-6">
          <Chatbot />
        </div>
      </Card>
    </section>
  </div>
);

export default DashboardPage;
