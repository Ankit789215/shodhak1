import React, { useMemo, useState } from "react";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import Divider from "../components/ui/Divider.jsx";

const siteMeta = (url) => {
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");
    const name = host
      .split(".")[0]
      .replace(/-/g, " ")
      .replace(/\b\w/g, (m) => m.toUpperCase());
    const icon = `https://www.google.com/s2/favicons?sz=64&domain_url=${u.origin}`;
    return { host, name, icon };
  } catch {
    return { host: url, name: url, icon: "" };
  }
};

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

  const suggestions = useMemo(() => {
    const base = [
      "https://www.khanacademy.org/",
      "https://www.coursera.org/",
      "https://www.edx.org/",
      "https://ocw.mit.edu/",
      "https://www.udacity.com/",
      "https://www.freecodecamp.org/",
    ];
    return base.map((u) => ({ url: u, ...siteMeta(u) }));
  }, []);

  return (
    <div className="grid gap-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold">Learning Resources</h1>
        <p className="text-[hsl(var(--muted-foreground))]">Discover personalized learning resources based on your interests</p>
      </div>

      {/* Search card */}
      <Card className="p-6">
        <div className="flex items-start gap-3">
          <span className="text-xl">🔎</span>
          <div className="w-full">
            <h3 className="mt-0 text-lg font-semibold">Find Resources</h3>
            <p className="m-0 text-[hsl(var(--muted-foreground))]">Enter your interests or subjects you’d like to learn about</p>
            <div className="mt-3 flex gap-3">
              <Input
                value={interests}
                onChange={setInterests}
                placeholder="e.g., programming, data science, engineering..."
                className="h-12 rounded-xl text-base pl-4"
              />
              <Button className="h-12 px-5" onClick={getResources}>Find Resources</Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Suggested resources grid */}
      <div>
        <h3 className="mt-0 text-lg font-semibold">Suggested Resources</h3>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {suggestions.map((s, i) => (
            <Card key={i} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {s.icon ? (
                  <img src={s.icon} alt="" className="h-8 w-8 rounded" />
                ) : (
                  <span className="h-8 w-8 grid place-items-center rounded bg-[hsl(var(--muted))]">🔗</span>
                )}
                <div>
                  <div className="font-semibold leading-5">{s.name}</div>
                  <div className="text-sm text-[hsl(var(--muted-foreground))]">{s.host}</div>
                </div>
              </div>
              <Button variant="secondary" onClick={() => window.open(s.url, "_blank")}>Open</Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Search results */}
      {resources.length > 0 && (
        <div>
          <h3 className="mt-0 text-lg font-semibold">Results</h3>
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r, i) => {
              const meta = siteMeta(r);
              return (
                <Card key={i} className="p-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    {meta.icon ? (
                      <img src={meta.icon} alt="" className="h-8 w-8 rounded" />
                    ) : (
                      <span className="h-8 w-8 grid place-items-center rounded bg-[hsl(var(--muted))]">🔗</span>
                    )}
                    <div>
                      <div className="font-semibold leading-5">{meta.name}</div>
                      <div className="text-sm text-[hsl(var(--muted-foreground))]">{meta.host}</div>
                    </div>
                  </div>
                  <a
                    href={r}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[hsl(var(--primary))] underline break-all"
                  >
                    {r}
                  </a>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourcesPage;
