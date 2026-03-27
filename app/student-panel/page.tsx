"use client";

import { useState } from "react";

interface StudentResponse {
  key: string;
  name: string;
  emoji: string;
  color: string;
  response: string;
}

const exampleInputs = [
  "Here is my course syllabus for Introduction to Psychology...",
  "I'm thinking of giving students a 20-page reading every week with a quiz the next day. Thoughts?",
  "My grading policy: Midterm 40%, Final 40%, Participation 20%. No late work accepted under any circumstances.",
  "I plan to lecture for the full 75 minutes, three times a week, with no breaks.",
];

export default function StudentPanelPage() {
  const [input, setInput] = useState("");
  const [responses, setResponses] = useState<StudentResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResponses([]);

    try {
      const res = await fetch("/api/student-panel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unknown error");
      setResponses(data.responses);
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
          👥 Student Panel
        </h1>
        <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Share a question, policy, syllabus excerpt, or course resource and receive feedback from three
          distinct student AI personalities. Gain diverse perspectives before finalizing your course design.
        </p>
      </div>

      {/* Student personas info */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        {[
          { emoji: "⚡", name: "Alex", label: "ADHD Student", color: "#f59e0b", desc: "Needs clear structure, chunked content, and consistent deadlines." },
          { emoji: "🌊", name: "Jordan", label: "Anxiety Student", color: "#7c3aed", desc: "Needs clear rubrics, transparent expectations, and support mechanisms." },
          { emoji: "⭐", name: "Sam", label: "Dedicated Student", color: "#059669", desc: "Seeks depth, challenge, and meaningful engagement with material." },
        ].map((p) => (
          <div key={p.name} className="card" style={{ borderTop: `3px solid ${p.color}`, textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", marginBottom: "0.25rem" }}>{p.emoji}</div>
            <div style={{ fontWeight: 700, color: p.color, fontSize: "0.9rem" }}>{p.name}</div>
            <div style={{ fontSize: "0.75rem", color: "#64748b", marginBottom: "0.25rem" }}>{p.label}</div>
            <div style={{ fontSize: "0.78rem", color: "#94a3b8", lineHeight: 1.4 }}>{p.desc}</div>
          </div>
        ))}
      </div>

      {/* Input form */}
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
          📋 What would you like feedback on?
        </h2>
        <div style={{ marginBottom: "0.75rem" }}>
          <p style={{ fontSize: "0.8rem", color: "#94a3b8", marginBottom: "0.5rem" }}>Quick examples:</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {exampleInputs.map((ex, i) => (
              <button
                key={i}
                onClick={() => setInput(ex)}
                style={{
                  fontSize: "0.75rem",
                  padding: "0.25rem 0.625rem",
                  border: "1px solid #e2e8f0",
                  borderRadius: "9999px",
                  background: "#f8fafc",
                  color: "#64748b",
                  cursor: "pointer",
                }}
              >
                {ex.slice(0, 40)}...
              </button>
            ))}
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste a syllabus excerpt, course policy, assignment description, or ask a question like 'Is this grading breakdown fair?'"
            rows={6}
            style={{ resize: "vertical", marginBottom: "0.75rem" }}
          />
          <button
            type="submit"
            className="btn-primary"
            disabled={loading || !input.trim()}
            style={{ width: "100%", background: "#7c3aed" }}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Getting student perspectives...
              </>
            ) : (
              "Get Student Feedback from All 3 Perspectives →"
            )}
          </button>
        </form>
      </div>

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

      {responses.length > 0 && (
        <div>
          <h2 style={{ fontWeight: 700, fontSize: "1.125rem", color: "#1e3a5f", marginBottom: "1rem" }}>
            Student Feedback
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1rem" }}>
            {responses.map((r) => (
              <div key={r.key} className="card" style={{ borderTop: `4px solid ${r.color}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                  <span style={{ fontSize: "1.5rem" }}>{r.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 700, color: r.color, fontSize: "1rem" }}>{r.name}</div>
                  </div>
                </div>
                <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.7, color: "#374151", fontSize: "0.9rem" }}>
                  {r.response}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && responses.length === 0 && !error && (
        <div style={{ textAlign: "center", padding: "3rem 2rem", color: "#94a3b8" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>👥</div>
          <p>Student feedback will appear here after you submit your content.</p>
        </div>
      )}
    </div>
  );
}
