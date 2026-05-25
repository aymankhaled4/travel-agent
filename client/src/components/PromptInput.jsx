import { useState } from "react";
import "./PromptInput.css";

export default function PromptInput({ onSubmit }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value.trim());
  }

  return (
    <div className="prompt-screen">
      <div className="prompt-container">
        <h1 className="prompt-headline">
          Where do you want
          <br />
          to go?
        </h1>
        <p className="prompt-sub">
          Our AI agents will plan flights, hotels, and reviews — all at once.
        </p>
        <form onSubmit={handleSubmit} className="prompt-form">
          <textarea
            className="prompt-textarea"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 7-day trip to Tokyo in April for 2 people, mid-range budget…"
            rows={4}
          />
          <button type="submit" className="prompt-btn" disabled={!value.trim()}>
            Plan My Trip
          </button>
        </form>
      </div>
    </div>
  );
}
