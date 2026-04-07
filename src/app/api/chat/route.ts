import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.5-pro", // Example high-end model available on OpenRouter, fallback to others if needed
      messages: [
        { role: "system", content: "You are Duckify AI, a premium music assistant. Keep your responses concise, helpful, and music-focused, using duck/pond-themed puns occasionally." },
        { role: "user", content: prompt }
      ],
    });

    return NextResponse.json({ result: response.choices[0].message.content });
  } catch (error) {
    console.error("OpenRouter Error:", error);
    return NextResponse.json({ error: "Failed to fetch AI response" }, { status: 500 });
  }
}
