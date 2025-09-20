import React, { useMemo, useState } from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Divider from "../components/ui/Divider.jsx";
import { courses } from "../lib/data.js";

const CoursesPage = () => {
  const groups = useMemo(() => {
    const by = { Science: [], Commerce: [], Arts: [] };
    for (const c of courses) by[c.stream].push(c);
    return by;
  }, []);
  const [openId, setOpenId] = useState(null);
  const [tab, setTab] = useState("careers");

  const StreamSection = ({ stream, items }) => (
    <div className="bg-white rounded-2xl shadow p-8 mb-10">
      <div className="mb-7">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-1">{stream}</h2>
        <div className="text-gray-500">
          Courses and career paths in the {stream.toLowerCase()} stream.
        </div>
      </div>
      <div>
        {items.map((c, idx) => (
          <div key={c.id}>
            {/* Course Main Row */}
            <div
              onClick={() => setOpenId(openId === c.id ? null : c.id)}
              className="flex items-center justify-between cursor-pointer px-2 py-4 rounded-lg hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-4">
                <span className="h-8 w-8 flex items-center justify-center bg-blue-50 rounded-lg text-xl text-blue-600">
                  {c.icon}
                </span>
                <span className="text-lg md:text-xl font-bold text-gray-900">{c.name}</span>
              </div>
              <span className={`select-none text-gray-400 text-xl transition-transform ${openId === c.id ? "rotate-180" : ""}`}>▾</span>
            </div>
            {/* Expanded Details */}
            {openId === c.id && (
              <div className="bg-gray-50 rounded-xl mt-2 px-6 py-5">
                <div className="flex gap-2 flex-wrap mb-4">
                  {[
                    { key: "careers", label: "Careers" },
                    { key: "details", label: "Details" },
                    { key: "industry", label: "Industry" },
                    { key: "journeys", label: "Journeys" },
                  ].map((t) => (
                    <Button
                      key={t.key}
                      variant={tab === t.key ? "primary" : "secondary"}
                      onClick={e => {
                        e.stopPropagation();
                        setTab(t.key);
                      }}
                    >
                      {t.label}
                    </Button>
                  ))}
                </div>
                {tab === "careers" && (
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <div className="font-semibold mb-2">Career Paths</div>
                      <ul className="list-disc pl-6 space-y-1">
                        {c.careerPaths.map((p, i) => (
                          <li key={i}>{p.icon} {p.name}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div><span className="font-semibold">Further Studies:</span> {c.furtherStudies.join(", ")}</div>
                      <div><span className="font-semibold">Government Exams:</span> {c.govExams.join(", ")}</div>
                    </div>
                  </div>
                )}
                {tab === "details" && (
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="mb-2">{c.description}</div>
                      <div><span className="font-semibold">Career Growth:</span> {c.careerGrowth}</div>
                      <div><span className="font-semibold">Packages:</span> Entry {c.packages.entry} • Experienced {c.packages.experienced}</div>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Videos</div>
                      <ul className="list-disc pl-6">
                        {c.videos.map((v, i) => (
                          <li key={i}>
                            <a href={v} target="_blank" rel="noreferrer" className="text-blue-600 underline">{v}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {tab === "industry" && (
                  <div>
                    <div className="font-semibold mb-2">Top Companies</div>
                    <ul className="list-disc pl-6">
                      {c.topCompanies.map((co, i) => (
                        <li key={i}>{co}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {tab === "journeys" && (
                  <div>
                    <div className="font-semibold mb-2">Inspirational Journeys</div>
                    <ul className="list-disc pl-6">
                      {c.topPeople.map((p, i) => (
                        <li key={i}><strong>{p.name}:</strong> {p.story}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            {/* Row Divider */}
            {idx !== items.length - 1 && <Divider />}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen py-8 px-2">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900">Course-to-Career Explorer</h1>
          <p className="text-lg text-gray-500">Discover where each degree can take you.</p>
        </div>
        {/* Science */}
        <StreamSection stream="Science" items={groups.Science} />
        {/* Commerce */}
        <StreamSection stream="Commerce" items={groups.Commerce} />
        {/* Arts */}
        <StreamSection stream="Arts" items={groups.Arts} />
      </div>
    </div>
  );
};

export default CoursesPage;
