import { oauth2Client } from "@/lib/google";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Missing OAuth code" }, { status: 400 });
  }

  const { tokens } = await oauth2Client.getToken(code);

  const existing = await prisma.googleToken.findUnique({
    where: { provider: "google" },
  });

  await prisma.googleToken.upsert({
    where: { provider: "google" },
    update: {
      accessToken: tokens.access_token ?? existing?.accessToken ?? "",
      refreshToken: tokens.refresh_token ?? existing?.refreshToken,
      scope: tokens.scope ?? existing?.scope,
      tokenType: tokens.token_type ?? existing?.tokenType,
      expiryDate: tokens.expiry_date ? BigInt(tokens.expiry_date) : existing?.expiryDate,
    },
    create: {
      provider: "google",
      accessToken: tokens.access_token ?? "",
      refreshToken: tokens.refresh_token ?? null,
      scope: tokens.scope ?? null,
      tokenType: tokens.token_type ?? null,
      expiryDate: tokens.expiry_date ? BigInt(tokens.expiry_date) : null,
    },
  });

  return NextResponse.redirect(new URL("/dashboard", req.url));
}