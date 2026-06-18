import { NextResponse } from "next/server";
import { categories } from "@/lib/data";

export async function GET() {
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const category = {
      id: String(Date.now()),
      ...body,
    };
    return NextResponse.json(category, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
