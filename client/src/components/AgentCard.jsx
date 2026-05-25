import "./AgentCard.css";

export default function AgentCard({
  icon,
  name,
  variant,
  loading,
  done,
  result,
  delay = 0,
}) {
  const cls = [
    "agent-card",
    `agent-card--${variant}`,
    loading ? "agent-card--loading" : "",
    done ? "agent-card--done" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={cls}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="agent-card__header">
        <span className="agent-card__icon">{icon}</span>
        <span className="agent-card__name">{name} Agent</span>
        {loading && <span className="agent-card__status">Working…</span>}
        {done && <span className="agent-card__check">✓</span>}
      </div>
      {done && result && (
        <div className="agent-card__result">
          {typeof result === "string"
            ? result.split("\n").map((line, i) => (
                <p key={i} className={line.trim() === "" ? "blank" : ""}>
                  {line}
                </p>
              ))
            : JSON.stringify(result)}
        </div>
      )}
    </div>
  );
}
