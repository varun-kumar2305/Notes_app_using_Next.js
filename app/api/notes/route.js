import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import connectDB from "@/lib/mongodb";
import Note from "@/models/Note";

export async function GET(req) {
    const session = await getServerSession(authOptions);
    if(!session) return NextResponse.json({error: "Unauthorized"}, {status: 401});

    const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = parseInt(searchParams.get("limit")) || 3;
  const skip = (page - 1) * limit;

    await connectDB();
    
    const [notes, total] = await Promise.all([
    Note.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Note.countDocuments({ userId: session.user.id }),
  ]);

  return NextResponse.json({
    notes,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}

export async function POST(req) {
    const session = await getServerSession(authOptions);
    if(!session) return NextResponse.json({error: "Unauthorized"}, {status: 401});

    const { title, content } = await req.json();
    await connectDB();

    const note = await Note.create({ title, content, userId:session.user.id });
    return NextResponse.json(note);
}
