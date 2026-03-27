"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tools = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/knowledge-base", label: "Knowledge Base", icon: "📚" },
  { href: "/student-panel", label: "Student Panel", icon: "👥" },
  { href: "/resource-builder", label: "Resource Builder", icon: "🛠️" },
  { href: "/lecture-summarizer", label: "Lecture Summarizer", icon: "📝" },
  { href: "/discussion-prompts", label: "Discussion Prompts", icon: "💬" },
  { href: "/accessibility-checker", label: "Accessibility Checker", icon: "♿" },
  { href: "/grade-feedback", label: "Grade Feedback", icon: "📊" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.75rem 0 0",
          }}
        >
          <span style={{ fontSize: "1.5rem" }}>🎓</span>
          <span
            style={{
              color: "white",
              fontWeight: 700,
              fontSize: "1.1rem",
              letterSpacing: "-0.01em",
            }}
          >
            Carroll Faculty AI Tools
          </span>
        </div>
        <div
          style={{
            display: "flex",
            gap: "0.25rem",
            overflowX: "auto",
            paddingBottom: "0",
            marginTop: "0.5rem",
          }}
        >
          {tools.map((tool) => {
            const isActive = pathname === tool.href;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  padding: "0.5rem 0.875rem",
                  borderRadius: "0.5rem 0.5rem 0 0",
                  color: isActive ? "#1e3a5f" : "rgba(255,255,255,0.85)",
                  background: isActive ? "white" : "transparent",
                  fontWeight: isActive ? 600 : 400,
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  transition: "all 0.15s",
                  borderBottom: isActive ? "2px solid white" : "2px solid transparent",
                }}
              >
                <span>{tool.icon}</span>
                <span>{tool.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
