import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { error: "Legacy endpoint disabled. Use authenticated backend /api/teachers." },
    { status: 410 }
  );
}
