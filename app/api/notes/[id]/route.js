import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import connectDB from "@/lib/mongodb";
import Note from "@/models/Note";

export async function PUT(req, { params }) {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { title, content } = await req.json();
    await connectDB();

    const updated = await Note.findByIdAndUpdate(
        { _id: id, userId: session.user.id },
        { title, content },
        { new: true }
    );

    return NextResponse.json(updated);
}

export async function DELETE(req, { params }) {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    await Note.findOneAndDelete({ _id: id, userId: session.user.id });
    return NextResponse.json({ success: true });
}
