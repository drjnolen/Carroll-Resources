"use client";

import { useState } from "react";

export default function KnowledgeBasePage() {
  const [question, setQuestion] = useState("");
  const [context, setContext] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<{ q: string; a: string }[]>([]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const res = await fetch("/api/knowledge-base", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, context }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unknown error");
      setAnswer(data.answer);
      setHistory((prev) => [{ q: question, a: data.answer }, ...prev].slice(0, 10));
      setQuestion("");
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
          📚 AI Knowledge Base
        </h1>
        <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Paste your faculty handbook, policies, or any document text into the knowledge base below,
          then ask questions. The AI will answer based on your uploaded content.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", alignItems: "start" }}>
        {/* Left: Input */}
        <div>
          <div className="card" style={{ marginBottom: "1rem" }}>
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              📄 Knowledge Base Content
            </h2>
            <p style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "0.75rem" }}>
              Paste your document text here (e.g., faculty handbook sections, policies, course guidelines).
              Leave blank to use general Carroll University knowledge.
            </p>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Paste faculty handbook text, policies, or other documents here..."
              rows={10}
              style={{ resize: "vertical" }}
            />
            {context && (
              <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#64748b" }}>
                {context.split(/\s+/).filter(Boolean).length} words loaded
              </div>
            )}
          </div>

          <div className="card">
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              ❓ Ask a Question
            </h2>
            <form onSubmit={handleSubmit}>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g., What is the late work policy? What are the office hour requirements?"
                rows={3}
                style={{ resize: "vertical", marginBottom: "0.75rem" }}
              />
              <button
                type="submit"
                className="btn-primary"
                disabled={loading || !question.trim()}
                style={{ width: "100%" }}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Searching...
                  </>
                ) : (
                  "Ask Question →"
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right: Answer + History */}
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

          {answer && (
            <div className="card" style={{ marginBottom: "1rem", borderLeft: "4px solid #2563eb" }}>
              <h3 style={{ fontWeight: 700, color: "#2563eb", marginBottom: "0.75rem", fontSize: "0.9rem" }}>
                💡 Answer
              </h3>
              <p style={{ lineHeight: 1.7, whiteSpace: "pre-wrap", color: "#1e293b" }}>{answer}</p>
            </div>
          )}

          {history.length > 0 && (
            <div className="card">
              <h3 style={{ fontWeight: 700, color: "#1e3a5f", marginBottom: "1rem", fontSize: "0.9rem" }}>
                🕐 Recent Questions
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {history.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      borderBottom: i < history.length - 1 ? "1px solid #e2e8f0" : "none",
                      paddingBottom: i < history.length - 1 ? "0.75rem" : 0,
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "#374151", marginBottom: "0.25rem" }}>
                      Q: {item.q}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#64748b", lineHeight: 1.5 }}>
                      {item.a.slice(0, 150)}{item.a.length > 150 ? "..." : ""}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!answer && !error && history.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "3rem 2rem",
                color: "#94a3b8",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📚</div>
              <p>Your answer will appear here after you ask a question.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
