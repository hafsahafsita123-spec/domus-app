import { NextRequest, NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth";
import { readGallery, writeGallery } from "@/lib/db";

export async function GET() {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
  }

  const gallery = readGallery();
  return NextResponse.json(gallery);
}

export async function POST(request: NextRequest) {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const gallery = readGallery();
    const newItem = {
      ...body,
      id: Date.now().toString(),
      visible: true,
    };
    gallery.push(newItem);
    writeGallery(gallery);
    return NextResponse.json({ success: true, item: newItem });
  } catch (error) {
    console.error("Gallery add error:", error);
    return NextResponse.json({ error: "Fehler beim Hinzufügen" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const gallery = readGallery();
    const index = gallery.findIndex((item: { id: string }) => item.id === body.id);
    if (index === -1) {
      return NextResponse.json({ error: "Element nicht gefunden" }, { status: 404 });
    }
    gallery[index] = { ...gallery[index], ...body };
    writeGallery(gallery);
    return NextResponse.json({ success: true, item: gallery[index] });
  } catch (error) {
    console.error("Gallery update error:", error);
    return NextResponse.json({ error: "Fehler beim Aktualisieren" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID fehlt" }, { status: 400 });
    }
    const gallery = readGallery();
    const filtered = gallery.filter((item: { id: string }) => item.id !== id);
    writeGallery(filtered);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Gallery delete error:", error);
    return NextResponse.json({ error: "Fehler beim Löschen" }, { status: 500 });
  }
}
