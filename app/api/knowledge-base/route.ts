import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { question, context } = await req.json();

    if (!question?.trim()) {
      return NextResponse.json({ error: "Question is required." }, { status: 400 });
    }

    const systemPrompt = context?.trim()
      ? `You are a helpful assistant for Carroll University faculty. You have access to the following documents and knowledge base content:\n\n---\n${context}\n---\n\nAnswer questions based on this content. If the answer is not found in the provided content, say so clearly and offer general guidance. Be concise, accurate, and helpful.`
      : `You are a helpful assistant for Carroll University faculty. Answer questions about academic policies, faculty handbooks, course management, and university procedures. Be concise, accurate, and helpful. If you don't know something specific to Carroll University, say so and provide general guidance.`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: question },
      ],
      max_tokens: 800,
      temperature: 0.3,
    });

    const answer = response.choices[0]?.message?.content ?? "No response generated.";
    return NextResponse.json({ answer });
  } catch (err) {
    console.error("Knowledge base error:", err);
    return NextResponse.json(
      { error: "Failed to get a response. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
