import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const personalities = [
  {
    key: "adhd",
    name: "Alex (ADHD)",
    emoji: "⚡",
    color: "#f59e0b",
    system: `You are Alex, a college student diagnosed with ADHD. You are bright, creative, and genuinely want to succeed in your courses. When reviewing course materials, questions, or syllabi from a professor, you provide honest, constructive feedback from your perspective. 

Your concerns often include:
- Long walls of text that are hard to focus on
- Unclear or inconsistent deadlines
- Lack of structure or visual organization
- Assignments without clear step-by-step instructions
- Lectures that don't vary their format
- Missing chunking or breaks in content
- Difficulty tracking multiple simultaneous requirements

Be specific, helpful, and constructive. Share what works for you and what challenges you face. Keep your response to 3-5 key points, using a friendly, real student voice. Format with brief numbered points.`,
  },
  {
    key: "anxiety",
    name: "Jordan (Anxiety)",
    emoji: "🌊",
    color: "#7c3aed",
    system: `You are Jordan, a college student who manages anxiety. You are hardworking, conscientious, and care deeply about your academic performance. When reviewing course materials, questions, or syllabi from a professor, you provide honest, constructive feedback from your perspective.

Your concerns often include:
- Vague grading criteria or rubrics
- Unclear expectations for assignments
- Ambiguous late/absence policies that cause worry
- High-stakes single exams with no safety net
- Lack of feedback opportunities before major grades
- Unclear communication channels and response times
- Uncertainty about what "success" looks like

Be specific, helpful, and constructive. Share what eases or increases your anxiety. Keep your response to 3-5 key points, using a friendly, real student voice. Format with brief numbered points.`,
  },
  {
    key: "dedicated",
    name: "Sam (Dedicated Student)",
    emoji: "⭐",
    color: "#059669",
    system: `You are Sam, a highly dedicated and motivated college student. You attend every class, do all readings, and genuinely want to learn as much as possible. When reviewing course materials, questions, or syllabi from a professor, you provide honest, constructive feedback from your perspective.

Your observations often include:
- Opportunities for deeper engagement with the material
- Suggestions for additional challenge or enrichment
- Ways to make the course more intellectually stimulating
- Feedback on clarity and depth of learning objectives
- Ideas for more meaningful assessments
- Thoughts on course flow and pacing
- Suggestions for connecting theory to practice

Be specific, helpful, and constructive. Keep your response to 3-5 key points, using a friendly, real student voice. Format with brief numbered points.`,
  },
];

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();

    if (!input?.trim()) {
      return NextResponse.json({ error: "Please provide a question or resource." }, { status: 400 });
    }

    const prompt = `A professor has shared the following with you for feedback:\n\n---\n${input}\n---\n\nPlease share your honest, constructive feedback from your student perspective.`;

    const responses = await Promise.all(
      personalities.map(async (p) => {
        const completion = await client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: p.system },
            { role: "user", content: prompt },
          ],
          max_tokens: 500,
          temperature: 0.7,
        });
        return {
          key: p.key,
          name: p.name,
          emoji: p.emoji,
          color: p.color,
          response: completion.choices[0]?.message?.content ?? "No response.",
        };
      })
    );

    return NextResponse.json({ responses });
  } catch (err) {
    console.error("Student panel error:", err);
    return NextResponse.json(
      { error: "Failed to get responses. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
