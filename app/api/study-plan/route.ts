import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const {
      subjects,
      hours,
      examDate,
      difficultSubject,
      goal,
    } = await request.json();

    if (!subjects || subjects.length === 0 || !hours || !goal) {
      return NextResponse.json(
        { error: "Please provide all required study details." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are an expert student study planner.

Create a personalised and realistic study plan using these details:

Subjects: ${JSON.stringify(subjects)}
Available study hours per day: ${hours}
Exam date: ${examDate}
Most difficult subject: ${difficultSubject || "Not specified"}
Student's goal: ${goal}

Generate:
1. A daily study timetable.
2. Time allocation for each subject.
3. Extra practice for the difficult subject.
4. Short breaks between study sessions.
5. Revision recommendations.
6. Tips to achieve the student's goal.

Make the plan simple, practical and easy to follow.
Use clear headings and bullet points.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return NextResponse.json({
      plan: response.text || "No study plan was generated.",
    });

  } catch (error) {
    console.error("Study plan error:", error);

    return NextResponse.json(
      { error: "Unable to generate your study plan. Please try again." },
      { status: 500 }
    );
  }
}