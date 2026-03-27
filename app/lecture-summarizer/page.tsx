"use client";

import { useState } from "react";

const summaryTypes = [
  { key: "comprehensive", label: "📋 Comprehensive Summary", desc: "Full breakdown with key concepts and takeaways" },
  { key: "student-notes", label: "📓 Student Study Notes", desc: "Student-friendly format with review questions" },
  { key: "executive-summary", label: "⚡ Quick Overview", desc: "Brief executive summary under 200 words" },
  { key: "outline", label: "🗂️ Structured Outline", desc: "Roman numeral outline format" },
];

export default function LectureSummarizerPage() {
  const [content, setContent] = useState("");
  const [summaryType, setSummaryType] = useState("comprehensive");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/lecture-summarizer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, summaryType }),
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
          📝 Lecture Summarizer
        </h1>
        <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Paste lecture notes, transcripts, or reading excerpts and get an instant, well-structured
          summary. Choose your preferred format — comprehensive, student notes, quick overview, or outline.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", alignItems: "start" }}>
        <div>
          <div className="card" style={{ marginBottom: "1rem" }}>
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              📄 Lecture Content
            </h2>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your lecture notes, slides text, transcript, or reading excerpt here..."
              rows={12}
              style={{ resize: "vertical" }}
            />
            {content && (
              <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#64748b" }}>
                ~{content.split(/\s+/).filter(Boolean).length} words
              </div>
            )}
          </div>

          <div className="card">
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              📑 Summary Format
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
              {summaryTypes.map((st) => (
                <label
                  key={st.key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.625rem",
                    border: `1px solid ${summaryType === st.key ? "#059669" : "#e2e8f0"}`,
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                    background: summaryType === st.key ? "#f0fdf4" : "white",
                    transition: "all 0.15s",
                  }}
                >
                  <input
                    type="radio"
                    name="summaryType"
                    value={st.key}
                    checked={summaryType === st.key}
                    onChange={() => setSummaryType(st.key)}
                    style={{ accentColor: "#059669" }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{st.label}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{st.desc}</div>
                  </div>
                </label>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              className="btn-primary"
              disabled={loading || !content.trim()}
              style={{ width: "100%", background: "#059669" }}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Summarizing...
                </>
              ) : (
                "Generate Summary →"
              )}
            </button>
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
            <div className="card" style={{ borderLeft: "4px solid #059669" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 style={{ fontWeight: 700, color: "#059669", fontSize: "0.9rem" }}>
                  ✅ Summary Generated
                </h3>
                <button
                  onClick={() => navigator.clipboard.writeText(result)}
                  style={{
                    padding: "0.375rem 0.875rem",
                    border: "1px solid #059669",
                    borderRadius: "0.375rem",
                    background: "white",
                    color: "#059669",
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
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
              <p>Your summary will appear here after processing.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
