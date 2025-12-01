// app/api/gateway/[...path]/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {

  const cookie = req.headers.get("cookie") ?? "";

  const backendRes = await fetch("http://localhost:9999/customer/api/v1/customer/me", {
    method: "GET",
    headers: {
      Cookie: cookie,  // <-- pass session cookie to Spring
    },
  });

  const body = await backendRes.text();

  console.log(body)
  return new NextResponse(body, {
    status: backendRes.status,
    headers: {
      "Content-Type": backendRes.headers.get("content-type") || "application/json",
      // CORS FIX
      "Access-Control-Allow-Origin": "http://localhost:3001",
      "Access-Control-Allow-Credentials": "true",
    },
  });
}


// Handle Preflight for CORS (very important)
export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "http://localhost:3001",
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}