import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Update from "@/models/Update";
import { MOCK_UPDATES } from "@/lib/mockData";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const corridor = searchParams.get("corridor");

    if (!process.env.MONGODB_URI) {
      const filtered = MOCK_UPDATES.filter((item) => {
        if (category && category !== "All" && item.category !== category) {
          return false;
        }
        if (
          corridor &&
          corridor !== "All Corridors" &&
          item.corridor !== corridor
        ) {
          return false;
        }
        return item.published;
      });
      return NextResponse.json(
        { updates: filtered, source: "mock" },
        { status: 200 }
      );
    }

    await connectDB();
    const filter: Record<string, unknown> = { published: true };
    if (category && category !== "All") {
      filter.category = category;
    }
    if (corridor && corridor !== "All Corridors") {
      filter.corridor = corridor;
    }

    const updates = await Update.find(filter)
      .sort({ publishedAt: -1 })
      .limit(50)
      .lean();

    return NextResponse.json({ updates, source: "mongodb" }, { status: 200 });
  } catch (error) {
    console.error("GET /api/updates error:", error);
    return NextResponse.json(
      { error: "Failed to fetch updates" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const created = await Update.create(body);
    return NextResponse.json({ update: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/updates error:", error);
    return NextResponse.json(
      { error: "Failed to create update" },
      { status: 400 }
    );
  }
}
