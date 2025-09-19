import React, { useState } from "react";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import { quizQuestions, courses } from "../../lib/data.js";
import { clamp } from "../../lib/utils.js";

const QuizPage = ({ onSubmit }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const current = quizQuestions[step];
  const progress = Math.round(((step + 1) / quizQuestions.length) * 100);

  const select = (qid, oid) => setAnswers({ ...answers, [qid]: oid });

  const computeRecommendations = () => {
    const counts = { Science: 0, Commerce: 0, Arts: 0 };
    Object.entries(answers).forEach(([, v]) => {
      if (["maths", "science", "engineering", "lab"].includes(v)) counts.Science++;
      if (["finance", "commerce", "corporate", "operations"].includes(v)) counts.Commerce++;
      if (["arts", "media", "creative", "people", "studio"].includes(v)) counts.Arts++;
    });
    const recommendedStream = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    const recommendedCourses = courses.filter((c) => c.stream === recommendedStream).slice(0, 3).map((c) => c.name);
    const recommendedCareers = courses
      .filter((c) => c.stream === recommendedStream)
      .flatMap((c) => c.careerPaths.map((p) => p.name))
      .slice(0, 5);
    const bestCareerOption = recommendedCareers[0] || "Generalist";
    const reasoning = `Based on your choices, ${recommendedStream} aligns with your interests and strengths.`;
    return { recommendedStream, recommendedCourses, recommendedCareers, bestCareerOption, reasoning };
  };

  return (
    <div className="grid gap-3">
      <h2 className="text-xl font-semibold">Aptitude Quiz</h2>
      <div className="h-2 bg-[hsl(var(--border))] rounded">
        <div className="h-2 bg-green-700 rounded" style={{ width: `${progress}%` }} />
      </div>
      <Card>
        <h3 className="mt-0 font-semibold">{current.question}</h3>
        <div className="grid gap-2">
          {current.options.map((o) => (
            <label key={o.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={current.id}
                checked={answers[current.id] === o.id}
                onChange={() => select(current.id, o.id)}
              />
              <span>{o.text}</span>
            </label>
          ))}
        </div>
        <div className="flex justify-between mt-3">
          <Button onClick={() => setStep(clamp(step - 1, 0, quizQuestions.length - 1))} disabled={step === 0}>
            Previous
          </Button>
          {step < quizQuestions.length - 1 ? (
            <Button onClick={() => setStep(clamp(step + 1, 0, quizQuestions.length - 1))} disabled={!answers[current.id]}>
              Next
            </Button>
          ) : (
            <Button onClick={() => onSubmit(computeRecommendations())} disabled={Object.keys(answers).length < quizQuestions.length}>
              Submit
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default QuizPage;
