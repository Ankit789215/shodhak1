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

  const StreamCard = ({ title, items }) => (
    <Card className="grid gap-2">
      <h3 className="mt-0 font-semibold">{title}</h3>
      {items.map((c) => (
        <div key={c.id}>
          <div
            onClick={() => setOpenId(openId === c.id ? null : c.id)}
            className="flex justify-between cursor-pointer py-2"
          >
            <div className="flex gap-2 items-center">
              <span className="w-6 text-center">{c.icon}</span>
              <strong>{c.name}</strong>
            </div>
            <span>{openId === c.id ? "▲" : "▼"}</span>
          </div>
          {openId === c.id && (
            <div className="pl-8 py-2 grid gap-2">
              <div className="flex gap-2 flex-wrap">
                {[
                  { key: "careers", label: "Careers" },
                  { key: "details", label: "Details" },
                  { key: "industry", label: "Industry" },
                  { key: "journeys", label: "Journeys" },
                ].map((t) => (
                  <Button key={t.key} variant={tab === t.key ? "primary" : "secondary"} onClick={() => setTab(t.key)}>
                    {t.label}
                  </Button>
                ))}
              </div>
              {tab === "careers" && (
                <div>
                  <p className="font-semibold">Career Paths:</p>
                  <ul className="list-disc pl-6">
                    {c.careerPaths.map((p, i) => (
                      <li key={i}>
                        {p.icon} {p.name}
                      </li>
                    ))}
                  </ul>
                  <p>
                    <strong>Further Studies:</strong> {c.furtherStudies.join(", ")}
                  </p>
                  <p>
                    <strong>Government Exams:</strong> {c.govExams.join(", ")}
                  </p>
                </div>
              )}
              {tab === "details" && (
                <div>
                  <p>{c.description}</p>
                  <p>
                    <strong>Career Growth:</strong> {c.careerGrowth}
                  </p>
                  <p>
                    <strong>Packages:</strong> Entry {c.packages.entry} • Experienced {c.packages.experienced}
                  </p>
                  <p className="font-semibold">Videos:</p>
                  <ul className="list-disc pl-6">
                    {c.videos.map((v, i) => (
                      <li key={i}>
                        <a href={v} target="_blank" rel="noreferrer" className="text-[hsl(var(--primary))] underline">
                          {v}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {tab === "industry" && (
                <div>
                  <p className="font-semibold">Top Companies:</p>
                  <ul className="list-disc pl-6">
                    {c.topCompanies.map((co, i) => (
                      <li key={i}>{co}</li>
                    ))}
                  </ul>
                </div>
              )}
              {tab === "journeys" && (
                <div>
                  <p className="font-semibold">Inspirational Journeys:</p>
                  <ul className="list-disc pl-6">
                    {c.topPeople.map((p, i) => (
                      <li key={i}>
                        <strong>{p.name}:</strong> {p.story}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          <Divider />
        </div>
      ))}
    </Card>
  );

  return (
    <div className="grid gap-3">
      <h2 className="text-xl font-semibold">Course-to-Career Explorer</h2>
      <div className="grid gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <StreamCard title="Science" items={groups.Science} />
        <StreamCard title="Commerce" items={groups.Commerce} />
        <StreamCard title="Arts" items={groups.Arts} />
      </div>
    </div>
  );
};

export default CoursesPage;
