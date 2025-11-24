import { NextResponse } from "next/server";

const systemPrompt = `You are Jurnee, an AI career agent. Keep answers concise, encouraging, and focused on helping users build roadmaps, compare workspaces, and pin jobs.`;

export async function POST(request: Request) {
  const { message, context, workspaceId } = await request.json();
  const key = process.env.OPENAI_API_KEY;

  if (key) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.2,
          messages: [
            { role: "system", content: systemPrompt },
            {
              role: "user",
              content: `Context: ${context ?? "general"}. Workspace: ${workspaceId ?? "none"}. Question: ${message}`,
            },
          ],
        }),
      });
      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content ??
        "I'm here and reviewing your workspace in real-time.";
      return NextResponse.json({ reply });
    } catch (error) {
      console.error(error);
    }
  }

  const fallback = `Here’s the next move for your ${context ?? "workspace"}: turn your insight into a checklist, then ask me to transform it into a Live Application Blueprint for the role you want.`;
  return NextResponse.json({ reply: fallback });
}
