import { NextRequest, NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth";
import { readContent, writeContent } from "@/lib/db";

export async function GET() {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
  }

  const content = readContent();
  return NextResponse.json(content);
}

export async function PUT(request: NextRequest) {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const currentContent = readContent();
    const updatedContent = { ...currentContent, ...body };
    writeContent(updatedContent);
    return NextResponse.json({ success: true, content: updatedContent });
  } catch (error) {
    console.error("Content update error:", error);
    return NextResponse.json({ error: "Fehler beim Speichern" }, { status: 500 });
  }
}
