import { useState } from "react";
import PromptInput from "./components/PromptInput.jsx";
import AgentCard from "./components/AgentCard.jsx";
import ResultPanel from "./components/ResultPanel.jsx";
import "./App.css";

const AGENTS = [
  { key: "planner", icon: "🗺️", name: "Planner", variant: "planner" },
  { key: "flights", icon: "✈️", name: "Flight", variant: "flight" },
  { key: "reviews", icon: "⭐", name: "Reviews", variant: "reviews" },
  { key: "hotels", icon: "🏨", name: "Hotel", variant: "hotel" },
];

export default function App() {
  const [screen, setScreen] = useState("input");
  const [agents, setAgents] = useState({
    planner: { loading: false, done: false, result: "" },
    flights: { loading: false, done: false, result: "" },
    reviews: { loading: false, done: false, result: "" },
    hotels: { loading: false, done: false, result: "" },
  });
  const [phase, setPhase] = useState(0);
  const [allDone, setAllDone] = useState(false);
  const [summary, setSummary] = useState(null);

  function handleSubmit(task) {
    setScreen("agents");
    setPhase(0);
    setAllDone(false);
    setSummary(null);
    setAgents({
      planner: { loading: false, done: false, result: "" },
      flights: { loading: false, done: false, result: "" },
      reviews: { loading: false, done: false, result: "" },
      hotels: { loading: false, done: false, result: "" },
    });

    const controller = new AbortController();

    fetch("/api/travel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
      signal: controller.signal,
    }).then((res) => {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      function read() {
        reader.read().then(({ done, value }) => {
          if (done) return;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop();

          let currentEvent = "";
          for (const line of lines) {
            if (line.startsWith("event: ")) {
              currentEvent = line.slice(7);
            } else if (line.startsWith("data: ")) {
              const data = JSON.parse(line.slice(6));
              handleSSE(currentEvent, data);
            }
          }
          read();
        });
      }
      read();
    });
  }

  function handleSSE(event, data) {
    switch (event) {
      case "planner_start":
        setPhase(1);
        setAgents((prev) => ({
          ...prev,
          planner: { loading: true, done: false, result: "" },
        }));
        break;
      case "planner_done":
        setAgents((prev) => ({
          ...prev,
          planner: { loading: false, done: true, result: data },
        }));
        break;
      case "parallel_start":
        setPhase(2);
        setAgents((prev) => ({
          ...prev,
          flights: { loading: true, done: false, result: "" },
          reviews: { loading: true, done: false, result: "" },
          hotels: { loading: true, done: false, result: "" },
        }));
        break;
      case "flights_done":
        setAgents((prev) => ({
          ...prev,
          flights: { loading: false, done: true, result: data },
        }));
        break;
      case "reviews_done":
        setAgents((prev) => ({
          ...prev,
          reviews: { loading: false, done: true, result: data },
        }));
        break;
      case "hotels_done":
        setAgents((prev) => ({
          ...prev,
          hotels: { loading: false, done: true, result: data },
        }));
        break;
      case "done":
        setAllDone(true);
        setSummary(data);
        break;
      default:
        break;
    }
  }

  function handleReset() {
    setScreen("input");
    setPhase(0);
    setAllDone(false);
    setSummary(null);
  }

  if (screen === "input") {
    return <PromptInput onSubmit={handleSubmit} />;
  }

  return (
    <div className="agent-view">
      <button className="back-btn" onClick={handleReset}>
        ← New Trip
      </button>
      <div className="agents-grid">
        {phase >= 1 && (
          <div className="phase-row phase-1">
            <AgentCard
              icon={AGENTS[0].icon}
              name={AGENTS[0].name}
              variant={AGENTS[0].variant}
              loading={agents.planner.loading}
              done={agents.planner.done}
              result={agents.planner.result}
            />
          </div>
        )}
        {phase >= 2 && (
          <div className="phase-row phase-2">
            {AGENTS.slice(1).map((a, i) => (
              <AgentCard
                key={a.key}
                icon={a.icon}
                name={a.name}
                variant={a.variant}
                loading={agents[a.key].loading}
                done={agents[a.key].done}
                result={agents[a.key].result}
                delay={i * 120}
              />
            ))}
          </div>
        )}
      </div>
      {allDone && summary && <ResultPanel summary={summary} />}
    </div>
  );
}
