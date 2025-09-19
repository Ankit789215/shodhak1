import React, { useState } from "react";
import Card from "../components/ui/Card.jsx";
import Divider from "../components/ui/Divider.jsx";
import { timelineEvents } from "../lib/data.js";

const TimelinePage = () => {
  const [openId, setOpenId] = useState(null);
  return (
    <div className="grid gap-3">
      <h2 className="text-xl font-semibold">Important Timeline</h2>
      <Card>
        {timelineEvents.map((e, i) => (
          <div key={e.id}>
            <div
              onClick={() => setOpenId(openId === e.id ? null : e.id)}
              className="flex justify-between cursor-pointer py-2"
              aria-expanded={openId === e.id}
            >
              <div>
                <strong>
                  {e.title} • {e.category}
                </strong>
                <div className="text-[hsl(var(--muted))]">{new Date(e.date).toDateString()}</div>
              </div>
              <span>{openId === e.id ? "▲" : "▼"}</span>
            </div>
            {openId === e.id && (
              <div className="py-2">
                <p className="m-0">{e.description}</p>
                <p className="m-0 text-[hsl(var(--muted))]">{e.details}</p>
              </div>
            )}
            {i < timelineEvents.length - 1 && <Divider />}
          </div>
        ))}
      </Card>
    </div>
  );
};

export default TimelinePage;
