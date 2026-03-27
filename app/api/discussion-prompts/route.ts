import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { topic, courseLevel, style, count } = await req.json();

    if (!topic?.trim()) {
      return NextResponse.json({ error: "A topic or course content is required." }, { status: 400 });
    }

    const styleDescriptions: Record<string, string> = {
      socratic: "Socratic questioning style — probe assumptions, explore implications, seek definitions, and challenge logic. Questions should be open-ended and thought-provoking.",
      "case-study": "Case-study based — present realistic scenarios students must analyze and discuss. Ground each question in a concrete situation.",
      debate: "Debate-oriented — questions that present two sides of an issue, prompting students to take and defend a position.",
      reflective: "Reflective and personal — questions that connect course content to students' own experiences, values, and future goals.",
      analytical: "Analytical and critical thinking — questions that require breaking down concepts, comparing ideas, and evaluating evidence.",
    };

    const styleDesc = styleDescriptions[style] ?? styleDescriptions.socratic;
    const numQuestions = Math.min(Math.max(parseInt(count) || 6, 3), 12);

    const prompt = `Generate ${numQuestions} discussion questions for a ${courseLevel || "college"}-level course.

Style: ${styleDesc}

Topic/Content:
${topic}

Format each question as:
**Question [N]:** [The question]
*Facilitator note:* [Brief note on what good discussion looks like or what to probe for]

Make the questions progressively more challenging, from foundational to evaluative or creative thinking.`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert faculty developer and pedagogical specialist in higher education. You create engaging, rigorous discussion questions that promote critical thinking, meaningful dialogue, and deep learning.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const result = response.choices[0]?.message?.content ?? "No questions generated.";
    return NextResponse.json({ result });
  } catch (err) {
    console.error("Discussion prompts error:", err);
    return NextResponse.json(
      { error: "Failed to generate questions. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
