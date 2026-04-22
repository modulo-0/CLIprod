import { prisma } from "@/lib/prisma";
import { Coins, Users, BookOpen, Settings } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

async function UserPoints({ userId }: { userId: string }) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full font-bold">
      <Coins size={18} />
      <span>{user?.points || 0} pts</span>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Simulé : Id de l'utilisateur (à remplacer par Clerk ou NextAuth)
  const userId = "clm123456";

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Sidebar de Navigation */}
      <aside className="w-64 border-r bg-white dark:bg-zinc-900 flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-blue-600">EduConnect AI</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-600 font-medium hover:bg-blue-100 transition">
            <BookOpen size={20} /> Dashboard
          </Link>
          <Link href="/dashboard/groups" className="flex items-center gap-3 p-3 rounded-lg text-zinc-600 hover:bg-zinc-100 transition">
            <Users size={20} /> Mes Groupes
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 p-3 rounded-lg text-zinc-600 hover:bg-zinc-100 transition">
            <Settings size={20} /> Paramètres
          </Link>
        </nav>

        <div className="p-4 border-t">
          <Suspense fallback={<div className="h-10 bg-zinc-100 animate-pulse rounded-full" />}>
            <UserPoints userId={userId} />
          </Suspense>
        </div>
      </aside>

      {/* Contenu Principal */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b bg-white dark:bg-zinc-900 flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold">Espace d'Apprentissage</h2>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
