import { NextResponse } from "next/server";

const orders: unknown[] = [];

export async function GET() {
  return NextResponse.json(orders);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const order = {
      id: `ORD-${String(Date.now()).slice(-6)}`,
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    orders.push(order);
    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
