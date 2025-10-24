import { NextResponse } from "next/server";
import { apiCache } from "@/lib/cache";

export async function GET() {
  try {
    const stats = apiCache.getStats();

    return NextResponse.json({
      cache: {
        size: stats.size,
        keys: stats.keys,
        details: stats.keys.map((key) => ({
          key,
          hasData: apiCache.has(key),
        })),
      },
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to get cache stats" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    apiCache.clear();

    return NextResponse.json({
      message: "Cache cleared successfully",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to clear cache" },
      { status: 500 }
    );
  }
}
