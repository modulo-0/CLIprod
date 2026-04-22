"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createGroup(formData: FormData) {
  const name = formData.get("name") as string;
  const isPrivate = formData.get("isPrivate") === "on";
  const userId = formData.get("userId") as string; // Ideally this would come from an auth session

  if (!name) return { error: "Name is required" };

  try {
    const group = await prisma.group.create({
      data: {
        name,
        isPrivate,
        members: {
          connect: { id: userId },
        },
      },
    });

    revalidatePath("/dashboard/groups");
    return { success: true, group };
  } catch (error) {
    console.error("Error creating group:", error);
    return { error: "Failed to create group" };
  }
}
