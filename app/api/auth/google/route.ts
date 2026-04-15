import { oauth2Client } from "@/lib/google";
import { NextResponse } from "next/server";

export async function GET() {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: ["https://www.googleapis.com/auth/gmail.readonly"],
    prompt: "consent",
  });

  return NextResponse.redirect(url);
}