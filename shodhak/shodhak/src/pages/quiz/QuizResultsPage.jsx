import React from "react";
import Card from "../../components/ui/Card.jsx";

const QuizResultsPage = ({ results }) => (
  <div className="grid gap-3">
    <h2 className="text-xl font-semibold">Quiz Results</h2>
    <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
      <Card>
        <h3 className="mt-0 font-semibold">Recommended Stream</h3>
        <p className="text-lg m-0">{results.recommendedStream}</p>
      </Card>
      <Card>
        <h3 className="mt-0 font-semibold">Best Career Option</h3>
        <p className="text-lg m-0">{results.bestCareerOption}</p>
      </Card>
    </div>
    <Card>
      <h3 className="mt-0 font-semibold">Recommended Courses</h3>
      <ul className="list-disc pl-6">
        {results.recommendedCourses.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <h3 className="mt-3 font-semibold">Recommended Careers</h3>
      <ul className="list-disc pl-6">
        {results.recommendedCareers.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
      <p className="text-[hsl(var(--muted))]">{results.reasoning}</p>
    </Card>
  </div>
);

export default QuizResultsPage;
