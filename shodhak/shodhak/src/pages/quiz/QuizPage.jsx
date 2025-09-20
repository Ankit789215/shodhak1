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
    <div className="min-h-screen bg-[#f5f8f9] flex flex-col items-center">
      {/* Progress */}
      <div className="w-full max-w-2xl mx-auto mt-6 mb-2 px-4">
        <div className="flex justify-between items-center mb-1">
          <div className="text-base">Question {step + 1} of {quizQuestions.length}</div>
          <div className="text-base text-gray-700">{progress}% Complete</div>
        </div>
        <div className="w-full h-4 rounded-full bg-gray-200">
          <div className="h-4 rounded-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>
      {/* Card */}
      <div className="max-w-2xl w-full mt-6 px-4">
        <Card className="bg-[#f9fbfa] p-10 rounded-2xl shadow border border-gray-100">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-1 text-gray-900">Career Aptitude Assessment</h2>
            <p className="text-gray-500">Answer honestly to get the most accurate career recommendations</p>
          </div>
          <div className="mb-7">
            <div className="text-xl font-semibold mb-3 text-gray-900">{current.question}</div>
            <ul className="space-y-4">
              {current.options.map((o) => (
                <li key={o.id}>
                  <label className="flex items-center gap-3 cursor-pointer text-lg">
                    <input
                      type="radio"
                      name={current.id}
                      className="accent-blue-600 w-6 h-6"
                      checked={answers[current.id] === o.id}
                      onChange={() => select(current.id, o.id)}
                    />
                    <span>{o.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-between items-center">
            <Button
              variant="secondary"
              className="rounded-lg px-6 py-2 flex items-center gap-2 text-lg font-semibold"
              onClick={() => setStep(clamp(step - 1, 0, quizQuestions.length - 1))}
              disabled={step === 0}
            >
              <span className="text-xl">←</span> Previous
            </Button>
            {step < quizQuestions.length - 1 ? (
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8 py-2 text-lg font-semibold"
                onClick={() => setStep(clamp(step + 1, 0, quizQuestions.length - 1))}
                disabled={!answers[current.id]}
              >
                Next <span className="text-xl">→</span>
              </Button>
            ) : (
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8 py-2 text-lg font-semibold"
                onClick={() => onSubmit(computeRecommendations())}
                disabled={Object.keys(answers).length < quizQuestions.length}
              >
                Submit
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default QuizPage;
