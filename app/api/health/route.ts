import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    message: "سرویس API آماده و فعال است",
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    status: "submitted",
    timestamp: new Date().toISOString(),
    message: `اطلاعات ${body?.fullName ?? "کاربر"} با موفقیت ثبت شد`,
  });
}
