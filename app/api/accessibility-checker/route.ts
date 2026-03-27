import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { content } = await req.json();

    if (!content?.trim()) {
      return NextResponse.json({ error: "Course material content is required." }, { status: 400 });
    }

    const prompt = `Analyze the following course material for accessibility issues and provide specific, actionable recommendations. Consider these accessibility dimensions:

1. **Cognitive Load & Clarity**: Is the language clear? Is information chunked appropriately? Are complex ideas explained step-by-step?
2. **Visual Accessibility**: Are there descriptions for any visual elements mentioned? Is formatting clear without relying solely on color?
3. **Reading Level & Language**: What reading level is assumed? Are acronyms explained? Is jargon defined?
4. **Neurodiversity Considerations**: Is the structure predictable and consistent? Are instructions broken into clear steps?
5. **Universal Design for Learning (UDL)**: Does it offer flexibility in how students engage with and demonstrate knowledge?
6. **Student Support**: Are there enough examples, analogies, or scaffolding for diverse learners?

For each issue found:
- Rate the severity: 🔴 High | 🟡 Medium | 🟢 Low/Suggestion
- Describe the specific issue
- Provide a concrete, actionable fix or rewrite

End with an **Overall Accessibility Score** (1-10) and a **Top 3 Priority Actions** summary.

Course material:
${content}`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert in Universal Design for Learning (UDL), accessibility in higher education, and inclusive course design. You help professors create materials that work for all students including those with disabilities, diverse learning styles, and varied backgrounds. Be specific, practical, and constructive.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 1200,
      temperature: 0.4,
    });

    const result = response.choices[0]?.message?.content ?? "No analysis generated.";
    return NextResponse.json({ result });
  } catch (err) {
    console.error("Accessibility checker error:", err);
    return NextResponse.json(
      { error: "Failed to analyze content. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
