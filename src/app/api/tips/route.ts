import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import ViewerTip from "@/models/ViewerTip";

export async function GET(request: NextRequest) {
  try {
    if (!process.env.MONGODB_URI) {
      return NextResponse.json({ tips: [], source: "mock" }, { status: 200 });
    }

    await connectDB();
    const status = request.nextUrl.searchParams.get("status");
    const filter: Record<string, unknown> = {};
    if (status) {
      filter.status = status;
    }

    const tips = await ViewerTip.find(filter)
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    return NextResponse.json({ tips, source: "mongodb" }, { status: 200 });
  } catch (error) {
    console.error("GET /api/tips error:", error);
    return NextResponse.json(
      { error: "Failed to fetch viewer tips" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const type = body?.type === "sponsorship" ? "sponsorship" : "tip-off";
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const contact = typeof body?.contact === "string" ? body.contact.trim() : "";
    const location =
      typeof body?.location === "string" ? body.location.trim() : undefined;
    const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !contact || !subject || !message) {
      return NextResponse.json(
        { error: "Please fill in Name, Contact, Subject, and Message." },
        { status: 400 }
      );
    }

    if (!process.env.MONGODB_URI) {
      return NextResponse.json(
        {
          tip: {
            _id: `preview-${Date.now()}`,
            type,
            name,
            contact,
            location,
            subject,
            message,
            status: "new",
            createdAt: new Date().toISOString(),
          },
          source: "mock",
        },
        { status: 201 }
      );
    }

    await connectDB();
    const created = await ViewerTip.create({
      type,
      name,
      contact,
      location,
      subject,
      message,
    });

    return NextResponse.json(
      { tip: created, source: "mongodb" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/tips error:", error);
    return NextResponse.json(
      { error: "Failed to submit viewer tip" },
      { status: 400 }
    );
  }
}
