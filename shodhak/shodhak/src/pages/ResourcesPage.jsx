import React, { useState } from "react";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import Divider from "../components/ui/Divider.jsx";

const ResourcesPage = () => {
  const [interests, setInterests] = useState("");
  const [resources, setResources] = useState([]);

  const getResources = () => {
    const q = encodeURIComponent(interests.trim() || "learning");
    const urls = [
      `https://www.khanacademy.org/search?page_search_query=${q}`,
      `https://www.coursera.org/search?query=${q}`,
      `https://ocw.mit.edu/search/?q=${q}`,
      `https://www.edx.org/search?q=${q}`,
      `https://github.com/topics/${q}`,
    ];
    setResources(urls);
  };

  return (
    <div className="grid gap-3">
      <h2 className="text-xl font-semibold">Personalized Learning Resources</h2>
      <Card>
        <div className="flex gap-2">
          <Input value={interests} onChange={setInterests} placeholder="e.g., data science, psychology" />
          <Button onClick={getResources}>Find Resources</Button>
        </div>
        <Divider />
        {resources.length === 0 ? (
          <p className="text-[hsl(var(--muted))]">Enter your interests to get a list of helpful resources.</p>
        ) : (
          <ul className="list-disc pl-6">
            {resources.map((r, i) => (
              <li key={i}>
                <a href={r} target="_blank" rel="noreferrer" className="text-[hsl(var(--primary))] underline">
                  {r}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
};

export default ResourcesPage;
