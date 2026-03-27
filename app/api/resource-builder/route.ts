import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const resourceTypes = {
  rubric: {
    label: "Grading Rubric",
    prompt: (content: string) =>
      `Based on the following course material, create a detailed grading rubric. Include 4-6 criteria, each with descriptions for Excellent (A), Proficient (B), Developing (C), and Needs Improvement (D/F) performance levels. Format as a clear, structured rubric a student can follow.\n\nCourse material:\n${content}`,
  },
  "study-guide": {
    label: "Student Study Guide",
    prompt: (content: string) =>
      `Based on the following course material, create a comprehensive student study guide. Include: key concepts and definitions, main themes, important examples, potential exam topics, and review questions. Make it student-friendly and well-organized.\n\nCourse material:\n${content}`,
  },
  "quiz-questions": {
    label: "Quiz Questions",
    prompt: (content: string) =>
      `Based on the following course material, generate 10 quiz questions. Include a mix of: 5 multiple choice (with 4 options and the correct answer marked), 3 short answer, and 2 true/false questions. Cover the key concepts from the material.\n\nCourse material:\n${content}`,
  },
  "learning-objectives": {
    label: "Learning Objectives",
    prompt: (content: string) =>
      `Based on the following course material, write 6-8 clear, measurable learning objectives using Bloom's Taxonomy action verbs. Format each as "By the end of this [unit/course/lesson], students will be able to..." Organize by cognitive level (Remember, Understand, Apply, Analyze, Evaluate, Create).\n\nCourse material:\n${content}`,
  },
  "discussion-questions": {
    label: "Discussion Questions",
    prompt: (content: string) =>
      `Based on the following course material, create 6-8 thought-provoking discussion questions that encourage critical thinking, personal reflection, and classroom dialogue. Include a mix of analytical, evaluative, and creative questions. For each question, add a brief facilitator note.\n\nCourse material:\n${content}`,
  },
  "assignment-prompt": {
    label: "Assignment Prompt",
    prompt: (content: string) =>
      `Based on the following course material, create a well-structured assignment prompt. Include: assignment overview, specific requirements and deliverables, learning objectives addressed, suggested length/format, grading criteria summary, and due date placeholder. Make it clear and motivating for students.\n\nCourse material:\n${content}`,
  },
};

export async function POST(req: NextRequest) {
  try {
    const { content, resourceType } = await req.json();

    if (!content?.trim()) {
      return NextResponse.json({ error: "Course material content is required." }, { status: 400 });
    }

    if (!resourceType || !(resourceType in resourceTypes)) {
      return NextResponse.json({ error: "Invalid resource type selected." }, { status: 400 });
    }

    const resource = resourceTypes[resourceType as keyof typeof resourceTypes];
    const userPrompt = resource.prompt(content);

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert instructional designer and curriculum developer for higher education. Create high-quality, practical academic resources that are clear, thorough, and immediately usable by professors.",
        },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 1200,
      temperature: 0.5,
    });

    const result = response.choices[0]?.message?.content ?? "No content generated.";
    return NextResponse.json({ result, label: resource.label });
  } catch (err) {
    console.error("Resource builder error:", err);
    return NextResponse.json(
      { error: "Failed to generate resource. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
