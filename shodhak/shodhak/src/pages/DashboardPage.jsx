import React from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Chatbot from "../components/Chatbot.jsx";

const QuickLinkCard = ({ icon, title, description, cta, onClick }) => (
  <Card className="p-6">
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
  <div className="space-y-6">
    {/* Welcome section */}
    <header className="space-y-1">
      <h1 className="m-0 text-3xl font-extrabold">Welcome back, Rahul! <span>👋</span></h1>
      <p className="text-[hsl(var(--muted))]">Continue your journey to discover the perfect career path</p>
    </header>

    {/* Profile completion */}
    <Card className="p-6">
      <h2 className="m-0 text-xl font-semibold">Your Profile</h2>
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="font-medium">Profile Completion</span>
        <span className="text-[hsl(var(--muted))]">75%</span>
      </div>
      <div className="mt-2 h-3 bg-[hsl(var(--border))] rounded-full overflow-hidden">
        <div className="h-full w-[75%] bg-[hsl(var(--primary))] rounded-full" />
      </div>
      <p className="mt-2 text-[hsl(var(--muted))]">Complete your profile to get more personalized recommendations</p>
    </Card>

    {/* Quick Links */}
    <section className="space-y-3">
      <h2 className="m-0 text-xl font-semibold">Quick Links</h2>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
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
    <section className="grid gap-6 grid-cols-1 xl:grid-cols-3">
      <Card className="p-6 xl:col-span-2">
        <h2 className="m-0 text-xl font-semibold">AI-Powered Recommendations</h2>
        <div className="mt-3">
          {recommendations ? (
            <div className="space-y-1">
              <p>
                Recommended Stream: <strong>{recommendations.recommendedStream}</strong>
              </p>
              <p>
                Best Career Option: <strong>{recommendations.bestCareerOption}</strong>
              </p>
              <p className="text-[hsl(var(--muted))]">{recommendations.reasoning}</p>
            </div>
          ) : (
            <p className="text-[hsl(var(--muted))]">Take the quiz to see recommendations here.</p>
          )}
        </div>
      </Card>
      <Card className="p-0 overflow-hidden xl:col-span-1">
        <div className="p-4 border-b border-[hsl(var(--border))]">
          <h2 className="m-0 text-xl font-semibold">AI Assistant</h2>
        </div>
        <div className="p-4">
          <Chatbot />
        </div>
      </Card>
    </section>
  </div>
);

export default DashboardPage;
