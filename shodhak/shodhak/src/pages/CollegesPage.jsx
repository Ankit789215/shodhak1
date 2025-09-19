import React, { useEffect, useState } from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { colleges } from "../lib/data.js";
import { haversineKm } from "../lib/utils.js";

const CollegesPage = () => {
  const [q, setQ] = useState("");
  const [sorted, setSorted] = useState(colleges);
  const [note, setNote] = useState("");

  useEffect(() => {
    const filtered = colleges.filter(
      (c) => c.name.toLowerCase().includes(q.toLowerCase()) || c.city.toLowerCase().includes(q.toLowerCase())
    );
    setSorted(filtered);
  }, [q]);

  const findNearest = () => {
    if (!navigator.geolocation) {
      setNote("Geolocation not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const withDist = [...colleges].map((c) => ({ ...c, dist: haversineKm(latitude, longitude, c.lat, c.lon) }));
        withDist.sort((a, b) => a.dist - b.dist);
        setSorted(withDist);
        setNote("Sorted by distance from your location.");
      },
      () => setNote("Permission denied or unavailable.")
    );
  };

  return (
    <div className="grid gap-3">
      <h2 className="text-xl font-semibold">Colleges</h2>
      <div className="flex gap-2">
        <Input value={q} onChange={setQ} placeholder="Search by name or city..." />
        <Button onClick={findNearest}>Find Nearest</Button>
      </div>
      {note && <div className="text-[hsl(var(--muted))]">{note}</div>}
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((c) => (
          <Card key={c.id}>
            <h3 className="mt-0 font-semibold">{c.name}</h3>
            <p>
              {c.city}, {c.state}
            </p>
            <p>
              <strong>Courses:</strong> {c.courses.join(", ")}
            </p>
            <p>
              <strong>Eligibility:</strong> {c.eligibility}
            </p>
            <p>
              <strong>Medium:</strong> {c.medium}
            </p>
            <p>
              <strong>Facilities:</strong> {c.facilities}
            </p>
            {c.dist != null && <p>Distance: {c.dist.toFixed(1)} km</p>}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CollegesPage;
