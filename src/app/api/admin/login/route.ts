import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createToken, setAuthCookie } from "@/lib/auth";
import { readUsers } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Benutzername und Passwort sind erforderlich" },
        { status: 400 }
      );
    }

    const users = readUsers();
    const user = users.find((u: { username: string }) => u.username === username);

    if (!user) {
      return NextResponse.json(
        { error: "Ungültige Anmeldedaten" },
        { status: 401 }
      );
    }

    // For the default admin, check against hardcoded password
    // In production, always use bcrypt
    let isValid = false;
    
    if (user.passwordHash.startsWith("$2")) {
      // Real bcrypt hash
      isValid = await bcrypt.compare(password, user.passwordHash);
    } else {
      // Fallback for initial setup
      isValid = password === "admin123";
    }

    if (!isValid) {
      return NextResponse.json(
        { error: "Ungültige Anmeldedaten" },
        { status: 401 }
      );
    }

    const token = await createToken({
      id: user.id,
      username: user.username,
      role: user.role,
    });

    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      user: { id: user.id, username: user.username, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Interner Serverfehler" },
      { status: 500 }
    );
  }
}
