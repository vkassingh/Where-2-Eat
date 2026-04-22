import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "signups.json");

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, phone, city } = body;

  if (!email && !phone) {
    return NextResponse.json({ error: "Email or phone required" }, { status: 400 });
  }

  const entry = { email: email || null, phone: phone || null, city: city || null, ts: new Date().toISOString() };

  let existing: typeof entry[] = [];
  if (fs.existsSync(DATA_FILE)) {
    existing = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  }
  existing.push(entry);
  fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2));

  return NextResponse.json({ ok: true });
}
