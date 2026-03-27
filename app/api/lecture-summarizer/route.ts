import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { content, summaryType } = await req.json();

    if (!content?.trim()) {
      return NextResponse.json({ error: "Lecture content is required." }, { status: 400 });
    }

    const prompts: Record<string, string> = {
      comprehensive: `Create a comprehensive summary of the following lecture content. Include:
1. **Main Topic & Overview** (2-3 sentences)
2. **Key Concepts** (bulleted list of 5-8 main ideas)
3. **Important Details & Examples** (organized by concept)
4. **Key Takeaways** (3-5 actionable insights)
5. **Vocabulary/Glossary** (if applicable)

Keep it clear and well-organized for both professors reviewing their lecture and students studying.

Lecture content:
${content}`,
      "student-notes": `Transform the following lecture content into student-friendly study notes. Format as:
1. **Topic** (with a one-sentence summary)
2. **The Big Picture** (why this matters)
3. **Main Points** (numbered, concise)
4. **Key Definitions** (term: definition format)
5. **Examples to Remember**
6. **Quick Review Questions** (3 self-check questions)

Use clear, student-friendly language.

Lecture content:
${content}`,
      "executive-summary": `Create a brief executive summary of the following lecture content. Format:
- **Topic:** [one line]
- **Core Argument/Theme:** [2-3 sentences]
- **Three Key Points:** [brief bullets]
- **One Key Quote or Example:** [if applicable]
- **Bottom Line:** [one sentence takeaway]

Keep it under 200 words.

Lecture content:
${content}`,
      outline: `Convert the following lecture content into a structured outline format:
- Use Roman numerals for main topics (I, II, III...)
- Use capital letters for subtopics (A, B, C...)
- Use numbers for details (1, 2, 3...)
- Add brief descriptive notes in parentheses where helpful
- Include a "Key Terms" section at the end

Lecture content:
${content}`,
    };

    const prompt = prompts[summaryType] ?? prompts.comprehensive;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert academic content specialist who creates clear, well-structured summaries of lecture content for higher education. Your summaries are accurate, well-organized, and immediately useful for professors and students.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 1000,
      temperature: 0.4,
    });

    const result = response.choices[0]?.message?.content ?? "No summary generated.";
    return NextResponse.json({ result });
  } catch (err) {
    console.error("Lecture summarizer error:", err);
    return NextResponse.json(
      { error: "Failed to generate summary. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
