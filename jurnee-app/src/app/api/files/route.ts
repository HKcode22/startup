import { NextResponse } from "next/server";

const categorize = (filename: string) => {
  const lower = filename.toLowerCase();
  if (lower.includes("resume")) return "Resume";
  if (lower.includes("cover")) return "Cover Letter";
  return "Other";
};

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  return NextResponse.json({
    file: {
      id: `file-${Date.now()}`,
      name: file.name,
      size: file.size,
      uploadedAt: new Date().toISOString(),
      category: categorize(file.name),
      tags: ["Tagged by Jurnee"],
    },
  });
}
