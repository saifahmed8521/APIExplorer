import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");

  if (!url) {
    return Response.json({ error: "Missing url parameter" }, { status: 400 });
  }

  try {
    const start = Date.now();
    const res = await fetch(url, {
      headers: { "Accept": "application/json" },
      signal: AbortSignal.timeout(8000), // 8s timeout
    });

    const elapsed = Date.now() - start;
    const contentType = res.headers.get("content-type") || "";
    const body = contentType.includes("application/json")
      ? await res.json()
      : await res.text();

    return Response.json({
      status: res.status,
      statusText: res.statusText,
      elapsed,
      body,
    });
  } catch (err: any) {
    return Response.json(
      { error: err.message || "Request failed" },
      { status: 500 }
    );
  }
}