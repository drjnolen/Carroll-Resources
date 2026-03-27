"use client";

import { useState } from "react";

const styles = [
  { key: "socratic", label: "🤔 Socratic Questioning", desc: "Probe assumptions and explore implications" },
  { key: "case-study", label: "📁 Case Study", desc: "Ground questions in realistic scenarios" },
  { key: "debate", label: "⚖️ Debate-Style", desc: "Students take and defend positions" },
  { key: "reflective", label: "🪞 Reflective", desc: "Connect content to personal experience" },
  { key: "analytical", label: "🔬 Analytical", desc: "Break down concepts and evaluate evidence" },
];

const courseLevels = [
  "Introductory (100-level)",
  "Intermediate (200-300 level)",
  "Upper Division (300-400 level)",
  "Graduate",
];

export default function DiscussionPromptsPage() {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("socratic");
  const [courseLevel, setCourseLevel] = useState("Introductory (100-level)");
  const [count, setCount] = useState("6");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/discussion-prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, style, courseLevel, count }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unknown error");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "0.5rem" }}>
          💬 Discussion Prompt Generator
        </h1>
        <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Generate thought-provoking discussion questions tailored to your course topic and level.
          Choose from Socratic, case-study, debate, reflective, or analytical styles.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", alignItems: "start" }}>
        <div>
          <div className="card" style={{ marginBottom: "1rem" }}>
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              📋 Topic & Settings
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "0.75rem" }}>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.875rem", color: "#374151", marginBottom: "0.375rem" }}>
                  Topic or Course Content
                </label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., 'The ethical implications of artificial intelligence in healthcare' or paste a reading excerpt..."
                  rows={5}
                  style={{ resize: "vertical" }}
                />
              </div>

              <div style={{ marginBottom: "0.75rem" }}>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.875rem", color: "#374151", marginBottom: "0.375rem" }}>
                  Course Level
                </label>
                <select
                  value={courseLevel}
                  onChange={(e) => setCourseLevel(e.target.value)}
                  style={{ width: "100%", padding: "0.625rem", border: "1px solid #e2e8f0", borderRadius: "0.5rem", fontSize: "0.875rem" }}
                >
                  {courseLevels.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.875rem", color: "#374151", marginBottom: "0.375rem" }}>
                  Number of Questions: <strong>{count}</strong>
                </label>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                  style={{ width: "100%", accentColor: "#d97706" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#94a3b8" }}>
                  <span>3</span><span>12</span>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={loading || !topic.trim()}
                style={{ width: "100%", background: "#d97706" }}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Generating questions...
                  </>
                ) : (
                  "Generate Discussion Questions →"
                )}
              </button>
            </form>
          </div>

          <div className="card">
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              🎨 Question Style
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {styles.map((s) => (
                <label
                  key={s.key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.625rem",
                    border: `1px solid ${style === s.key ? "#d97706" : "#e2e8f0"}`,
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                    background: style === s.key ? "#fffbeb" : "white",
                    transition: "all 0.15s",
                  }}
                >
                  <input
                    type="radio"
                    name="style"
                    value={s.key}
                    checked={style === s.key}
                    onChange={() => setStyle(s.key)}
                    style={{ accentColor: "#d97706" }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{s.label}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{s.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div>
          {error && (
            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fca5a5",
                borderRadius: "0.5rem",
                padding: "1rem",
                color: "#dc2626",
                marginBottom: "1rem",
              }}
            >
              ⚠️ {error}
            </div>
          )}

          {result && (
            <div className="card" style={{ borderLeft: "4px solid #d97706" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 style={{ fontWeight: 700, color: "#d97706", fontSize: "0.9rem" }}>
                  ✅ Discussion Questions
                </h3>
                <button
                  onClick={() => navigator.clipboard.writeText(result)}
                  style={{
                    padding: "0.375rem 0.875rem",
                    border: "1px solid #d97706",
                    borderRadius: "0.375rem",
                    background: "white",
                    color: "#d97706",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  📋 Copy
                </button>
              </div>
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.7,
                  color: "#1e293b",
                  fontSize: "0.875rem",
                  maxHeight: "600px",
                  overflowY: "auto",
                  padding: "0.5rem",
                  background: "#f8fafc",
                  borderRadius: "0.375rem",
                }}
              >
                {result}
              </div>
            </div>
          )}

          {!result && !error && (
            <div style={{ textAlign: "center", padding: "3rem 2rem", color: "#94a3b8" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💬</div>
              <p>Your discussion questions will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
