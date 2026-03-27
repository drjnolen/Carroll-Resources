import Link from "next/link";

const tools = [
  {
    href: "/knowledge-base",
    icon: "📚",
    title: "AI Knowledge Base",
    description:
      "Upload your faculty handbook, policies, and documents. Ask questions and get instant, accurate answers grounded in your uploaded materials.",
    color: "#2563eb",
    badge: "RAG-Powered",
  },
  {
    href: "/student-panel",
    icon: "👥",
    title: "Student Panel",
    description:
      "Share a question or resource (like a syllabus) and receive feedback from three AI student personalities: a student with ADHD, a student with anxiety, and a dedicated student.",
    color: "#7c3aed",
    badge: "3 Perspectives",
  },
  {
    href: "/resource-builder",
    icon: "🛠️",
    title: "Resource Builder",
    description:
      "Upload course materials and automatically generate related resources: rubrics, study guides, quiz questions, learning objectives, and more.",
    color: "#0891b2",
    badge: "Auto-Generate",
  },
  {
    href: "/lecture-summarizer",
    icon: "📝",
    title: "Lecture Summarizer",
    description:
      "Paste lecture notes or upload slides and get a structured summary, key takeaways, and student-friendly study notes in seconds.",
    color: "#059669",
    badge: "Quick Summaries",
  },
  {
    href: "/discussion-prompts",
    icon: "💬",
    title: "Discussion Prompt Generator",
    description:
      "Generate thought-provoking discussion questions, Socratic prompts, and critical thinking exercises tailored to your course content.",
    color: "#d97706",
    badge: "Engagement",
  },
  {
    href: "/accessibility-checker",
    icon: "♿",
    title: "Accessibility Checker",
    description:
      "Paste your course materials and get actionable suggestions to make them more accessible for students with diverse learning needs.",
    color: "#dc2626",
    badge: "Inclusive Design",
  },
  {
    href: "/grade-feedback",
    icon: "📊",
    title: "Grade Feedback Generator",
    description:
      "Input assignment criteria and student work to generate personalized, constructive feedback that helps students grow and improve.",
    color: "#9333ea",
    badge: "Personalized",
  },
];

export default function Home() {
  return (
    <div>
      <div
        style={{
          textAlign: "center",
          marginBottom: "3rem",
          padding: "2rem 0 1rem",
        }}
      >
        <h1
          style={{
            fontSize: "2.25rem",
            fontWeight: 800,
            color: "#1e3a5f",
            marginBottom: "0.75rem",
          }}
        >
          Welcome, Professor! 👋
        </h1>
        <p
          style={{
            fontSize: "1.125rem",
            color: "#64748b",
            maxWidth: "600px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Your AI-powered faculty toolkit. Choose a tool below to get started,
          or use the navigation tabs above.
        </p>
        <div
          style={{
            marginTop: "1rem",
            padding: "0.75rem 1.25rem",
            background: "#fef3c7",
            border: "1px solid #f59e0b",
            borderRadius: "0.5rem",
            display: "inline-block",
            fontSize: "0.875rem",
            color: "#92400e",
          }}
        >
          ⚠️ You need an OpenAI API key to use these tools. Set{" "}
          <code
            style={{
              background: "#fde68a",
              padding: "0.1rem 0.3rem",
              borderRadius: "0.25rem",
            }}
          >
            OPENAI_API_KEY
          </code>{" "}
          in your <code style={{ background: "#fde68a", padding: "0.1rem 0.3rem", borderRadius: "0.25rem" }}>.env.local</code> file.
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              className="card"
              style={{
                height: "100%",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
                borderTop: `3px solid ${tool.color}`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 8px 24px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "";
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "0.75rem",
                }}
              >
                <span style={{ fontSize: "2rem" }}>{tool.icon}</span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    padding: "0.25rem 0.625rem",
                    borderRadius: "9999px",
                    background: `${tool.color}18`,
                    color: tool.color,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  {tool.badge}
                </span>
              </div>
              <h2
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 700,
                  color: "#1e3a5f",
                  marginBottom: "0.5rem",
                }}
              >
                {tool.title}
              </h2>
              <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: 1.6 }}>
                {tool.description}
              </p>
              <div
                style={{
                  marginTop: "1rem",
                  color: tool.color,
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.25rem",
                }}
              >
                Open tool →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
