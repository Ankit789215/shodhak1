import React, { useState } from "react";
import Card from "./ui/Card.jsx";
import Input from "./ui/Input.jsx";
import Button from "./ui/Button.jsx";
import { courses, colleges } from "../lib/data.js";

const Chatbot = () => {
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("");

  const reply = (msg) => {
    const lower = msg.toLowerCase();
    let resp = "Thanks for asking!";
    if (lower.includes("course")) {
      const top = courses.slice(0, 3).map((c) => c.name).join(", ");
      resp = `Recommended courses: ${top}.`;
    } else if (lower.includes("college")) {
      const top = colleges.slice(0, 3).map((c) => c.name).join(", ");
      resp = `Top colleges you can explore: ${top}.`;
    } else if (lower.includes("exam")) {
      resp = "Important exams: JEE, NEET, CUET, CLAT depending on your stream.";
    } else if (lower.includes("help") || lower.includes("hi") || lower.includes("hello")) {
      resp = "Hi! I'm Disha. Ask me about courses, colleges, exams, or careers.";
    } else {
      resp = "I can help with courses, colleges, exams, and careers. What would you like to know?";
    }
    return resp;
  };

  const send = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    const newHistory = [...history, { role: "user", text: trimmed }];
    const bot = reply(trimmed);
    newHistory.push({ role: "assistant", text: bot });
    setHistory(newHistory);
    setMessage("");
  };

  return (
    <Card>
      <h3 className="mt-0 font-semibold">Chat with Disha</h3>
      <div className="max-h-60 overflow-auto border border-[hsl(var(--border))] rounded-lg p-2">
        {history.length === 0 && (
          <div className="text-[hsl(var(--muted))]">Say hello and ask about courses or colleges.</div>
        )}
        {history.map((m, i) => (
          <div key={i} className="my-1 flex gap-2">
            <strong>{m.role === "user" ? "You" : "Disha"}:</strong>
            <span>{m.text}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-2">
        <Input value={message} onChange={setMessage} placeholder="Type your message..." />
        <Button onClick={send}>Send</Button>
      </div>
    </Card>
  );
};

export default Chatbot;
