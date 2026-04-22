import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { geminiModel } from "@/lib/gemini";

const POINT_COST = 10;

export async function POST(req: Request) {
  try {
    const { userId, message, groupId } = await req.json();

    if (!userId || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Check points
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.points < POINT_COST) {
      return NextResponse.json({ error: "Insufficient points" }, { status: 403 });
    }

    // 2. Prepare Gemini call
    // We could include history here if we wanted
    const result = await geminiModel.generateContent(message);
    const aiResponse = result.response.text();

    // 3. Transaction: Deduct points and save messages
    const [updatedUser, userMsg, aiMsg] = await prisma.$transaction([
      prisma.user.update({
        where: { id: userId },
        data: { points: { decrement: POINT_COST } },
      }),
      prisma.message.create({
        data: {
          content: message,
          userId,
          groupId: groupId || null,
          isAI: false,
        },
      }),
      prisma.message.create({
        data: {
          content: aiResponse,
          userId,
          groupId: groupId || null,
          isAI: true,
        },
      }),
    ]);

    return NextResponse.json({
      response: aiResponse,
      newPoints: updatedUser.points,
    });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
