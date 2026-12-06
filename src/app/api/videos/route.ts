import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Video from "@/models/Video";
import { MOCK_VIDEOS } from "@/lib/mockData";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const series = searchParams.get("series");
    const routeTag = searchParams.get("routeTag");

    if (!process.env.MONGODB_URI) {
      const filtered = MOCK_VIDEOS.filter((video) => {
        if (series && series !== "All" && video.series !== series) {
          return false;
        }
        if (routeTag && routeTag !== "All Routes" && video.routeTag !== routeTag) {
          return false;
        }
        return true;
      });
      return NextResponse.json(
        { videos: filtered, source: "mock" },
        { status: 200 }
      );
    }

    await connectDB();
    const filter: Record<string, unknown> = {};
    if (series && series !== "All") {
      filter.series = series;
    }
    if (routeTag && routeTag !== "All Routes") {
      filter.routeTag = routeTag;
    }

    const videos = await Video.find(filter)
      .sort({ publishedAt: -1 })
      .limit(50)
      .lean();

    return NextResponse.json({ videos, source: "mongodb" }, { status: 200 });
  } catch (error) {
    console.error("GET /api/videos error:", error);
    return NextResponse.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const created = await Video.create(body);
    return NextResponse.json({ video: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/videos error:", error);
    return NextResponse.json(
      { error: "Failed to create video" },
      { status: 400 }
    );
  }
}
