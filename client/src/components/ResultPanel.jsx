import "./ResultPanel.css";

export default function ResultPanel({ summary }) {
  return (
    <div className="result-panel">
      <div className="result-panel__header">
        <span className="result-panel__icon">✨</span>
        <h2 className="result-panel__title">Trip Summary</h2>
      </div>
      <div className="result-panel__grid">
        <Section title="🗺️ Plan" content={summary.plan} />
        <Section title="✈️ Flights" content={summary.flights} />
        <Section title="⭐ Reviews" content={summary.reviews} />
        <Section title="🏨 Hotels" content={summary.hotels} />
      </div>
    </div>
  );
}

function Section({ title, content }) {
  return (
    <div className="result-section">
      <h3 className="result-section__title">{title}</h3>
      <div className="result-section__body">
        {typeof content === "string"
          ? content.split("\n").map((line, i) => (
              <p key={i} className={line.trim() === "" ? "blank" : ""}>
                {line}
              </p>
            ))
          : JSON.stringify(content)}
      </div>
    </div>
  );
}
