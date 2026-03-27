"use client";

import { useState } from "react";

const resourceTypes = [
  { key: "rubric", label: "📋 Grading Rubric", desc: "Detailed rubric with performance levels" },
  { key: "study-guide", label: "📖 Student Study Guide", desc: "Comprehensive review document" },
  { key: "quiz-questions", label: "❓ Quiz Questions", desc: "Mixed format quiz with answer key" },
  { key: "learning-objectives", label: "🎯 Learning Objectives", desc: "Bloom's Taxonomy-aligned goals" },
  { key: "discussion-questions", label: "💬 Discussion Questions", desc: "Critical thinking prompts" },
  { key: "assignment-prompt", label: "✏️ Assignment Prompt", desc: "Full assignment description" },
];

export default function ResourceBuilderPage() {
  const [content, setContent] = useState("");
  const [resourceType, setResourceType] = useState("rubric");
  const [result, setResult] = useState("");
  const [resultLabel, setResultLabel] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/resource-builder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, resourceType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unknown error");
      setResult(data.result);
      setResultLabel(data.label);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(result);
  }

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#1e3a5f", marginBottom: "0.5rem" }}>
          🛠️ Resource Builder
        </h1>
        <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Paste your course materials—lecture notes, readings, assignment descriptions—and instantly
          generate related academic resources like rubrics, study guides, quiz questions, and more.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", alignItems: "start" }}>
        {/* Left: Input */}
        <div>
          <div className="card" style={{ marginBottom: "1rem" }}>
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              📄 Course Material
            </h2>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your course material here — lecture notes, reading excerpts, assignment descriptions, topic outlines, etc."
              rows={12}
              style={{ resize: "vertical" }}
            />
          </div>

          <div className="card">
            <h2 style={{ fontWeight: 700, fontSize: "1rem", color: "#1e3a5f", marginBottom: "0.75rem" }}>
              🎯 Choose Resource Type
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
              {resourceTypes.map((rt) => (
                <label
                  key={rt.key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.625rem",
                    border: `1px solid ${resourceType === rt.key ? "#0891b2" : "#e2e8f0"}`,
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                    background: resourceType === rt.key ? "#ecfeff" : "white",
                    transition: "all 0.15s",
                  }}
                >
                  <input
                    type="radio"
                    name="resourceType"
                    value={rt.key}
                    checked={resourceType === rt.key}
                    onChange={() => setResourceType(rt.key)}
                    style={{ accentColor: "#0891b2" }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{rt.label}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{rt.desc}</div>
                  </div>
                </label>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              className="btn-primary"
              disabled={loading || !content.trim()}
              style={{ width: "100%", background: "#0891b2" }}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Generating...
                </>
              ) : (
                "Generate Resource →"
              )}
            </button>
          </div>
        </div>

        {/* Right: Result */}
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
            <div className="card" style={{ borderLeft: "4px solid #0891b2" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1rem",
                }}
              >
                <h3 style={{ fontWeight: 700, color: "#0891b2", fontSize: "0.9rem" }}>
                  Generated: {resultLabel}
                </h3>
                <button
                  onClick={handleCopy}
                  style={{
                    padding: "0.375rem 0.875rem",
                    border: "1px solid #0891b2",
                    borderRadius: "0.375rem",
                    background: "white",
                    color: "#0891b2",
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
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🛠️</div>
              <p>Your generated resource will appear here.</p>
              <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>
                Paste course material and select a resource type to get started.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
