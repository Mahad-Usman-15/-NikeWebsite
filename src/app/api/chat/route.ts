import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();

    if (!response.ok)
      throw new Error(data.error?.message || "Something went wrong");

    const apiResponse = data.candidates[0].content.parts[0].text.trim();
    return NextResponse.json({ message: apiResponse });
  } catch (error) {
    console.error("Error fetching from Gemini:", error);
    return NextResponse.json(
      { error: "Error fetching from GEMINI" },
      { status: 500 }
    );
  }
}
