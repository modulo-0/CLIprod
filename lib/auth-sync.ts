import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "./prisma";

export async function syncUser() {
  const { userId } = await auth();
  if (!userId) return null;

  const user = await currentUser();
  if (!user) return null;

  const email = user.emailAddresses[0]?.emailAddress;

  // Sync with Prisma
  const dbUser = await prisma.user.upsert({
    where: { email },
    update: {
      // Update fields if needed
    },
    create: {
      id: userId, // We can use Clerk ID as Prisma ID
      email,
      role: "STUDENT",
      points: 100, // Starting points
    },
  });

  return dbUser;
}
