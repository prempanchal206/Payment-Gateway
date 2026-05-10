import { NextResponse } from "next/server";

export async function POST() {
  const random = Math.random();

  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (random < 0.6) {
    return NextResponse.json({
      success: true,
      status: "success",
      message: "Payment successful",
    });
  }

  if (random < 0.85) {
    return NextResponse.json({
      success: false,
      status: "failed",
      message: "Insufficient funds",
    });
  }

  await new Promise((resolve) => setTimeout(resolve, 8000));

  return NextResponse.json({
    success: false,
    status: "timeout",
    message: "Payment timeout",
  });
}
