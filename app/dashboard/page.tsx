import { Suspense } from "react";
import ChatWindow from "@/components/ChatWindow";
import { prisma } from "@/lib/prisma";
import { Sparkles, TrendingUp, Users, BookOpen, Trophy, Cpu, Globe, Lock } from "lucide-react";
import { syncUser } from "@/lib/auth-sync";
import CreateGroupForm from "@/components/CreateGroupForm";
import CourseList from "@/components/CourseList";
import { redirect } from "next/navigation";

async function StatsGrid({ userId, points }: { userId: string, points: number }) {
  const userGroups = await prisma.group.count({
    where: { members: { some: { id: userId } } }
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-zinc-100 flex flex-col justify-between h-32">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-2xl w-fit">
          <Users size={20} />
        </div>
        <div>
          <p className="text-zinc-400 text-xs font-medium">Communauté Tech</p>
          <p className="text-xl font-bold text-zinc-800">{userGroups} Groupes</p>
        </div>
      </div>
      
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-zinc-100 flex flex-col justify-between h-32">
        <div className="p-2 bg-purple-50 text-purple-600 rounded-2xl w-fit">
          <TrendingUp size={20} />
        </div>
        <div>
          <p className="text-zinc-400 text-xs font-medium">Veille Techno</p>
          <p className="text-xl font-bold text-zinc-800">8 Sujets</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-3xl shadow-sm border border-zinc-100 flex flex-col justify-between h-32">
        <div className="p-2 bg-amber-50 text-amber-600 rounded-2xl w-fit">
          <Trophy size={20} />
        </div>
        <div>
          <p className="text-zinc-400 text-xs font-medium">Score Apprenti</p>
          <p className="text-xl font-bold text-zinc-800 font-mono tracking-tight">{points} XP</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-3xl shadow-sm border border-zinc-100 flex flex-col justify-between h-32">
        <div className="p-2 bg-green-50 text-green-600 rounded-2xl w-fit">
          <Cpu size={20} />
        </div>
        <div>
          <p className="text-zinc-400 text-xs font-medium">Niveau Expert</p>
          <p className="text-xl font-bold text-zinc-800 uppercase tracking-tighter text-sm">Dev Jr.</p>
        </div>
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  const dbUser = await syncUser();

  if (!dbUser) {
    redirect("/");
  }

  const userId = dbUser.id;

  // Récupération des messages existants
  const messages = await prisma.message.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
    take: 50
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-zinc-900 tracking-tight italic">DevHub AI 🚀</h1>
          <p className="text-zinc-500 mt-1 font-medium">Maîtrisez le futur de l'informatique avec Gemini.</p>
        </div>
        <div className="hidden md:block">
            <span className="text-[10px] font-black text-zinc-400 bg-zinc-100 px-3 py-1.5 rounded-full uppercase tracking-widest">Version Alpha 0.2.1</span>
        </div>
      </div>

      <Suspense fallback={<div className="h-32 bg-zinc-50 animate-pulse rounded-3xl mb-8" />}>
        <StatsGrid userId={userId} points={dbUser.points} />
      </Suspense>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Colonne Chat IA */}
        <div className="lg:col-span-8">
          <div className="bg-zinc-900 rounded-[2.5rem] p-1 shadow-2xl shadow-purple-500/10 overflow-hidden">
            <div className="bg-white/5 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <Sparkles className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-white tracking-wide">Gemini Tech Assistant</h3>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest italic">Core V1.5 Pro • Online</p>
                </div>
              </div>
              <div className="flex gap-1">
                 <div className="w-2 h-2 rounded-full bg-red-500/30" />
                 <div className="w-2 h-2 rounded-full bg-amber-500/30" />
                 <div className="w-2 h-2 rounded-full bg-green-500/30" />
              </div>
            </div>
            <ChatWindow 
              userId={userId} 
              initialMessages={messages.map(m => ({
                id: m.id,
                content: m.content,
                isAI: m.isAI
              }))} 
            />
          </div>
        </div>

        {/* Colonne Latérale */}
        <div className="lg:col-span-4 space-y-6">
          <Suspense fallback={<div className="h-64 bg-zinc-50 animate-pulse rounded-[2rem]" />}>
            <CourseList />
          </Suspense>

          <div className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-zinc-900">Veille Technologique ⚡️</h3>
                <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-wider">Top Trends</span>
            </div>
            <div className="space-y-4">
                {[
                    { label: "AI & LLM", title: "ChatGPT-5 & Gemini 2.0 Rumors", icon: <Sparkles size={14} className="text-purple-500" /> },
                    { label: "Blockchain", title: "Ethereum 2.0 Sharding", icon: <Lock size={14} className="text-orange-500" /> },
                    { label: "Quantum", title: "IBM Quantum Condor Processor", icon: <Cpu size={14} className="text-cyan-500" /> },
                    { label: "Web", title: "Next.js 16 Features Deep Dive", icon: <Globe size={14} className="text-zinc-900" /> }
                ].map((item, i) => (
                <div key={i} className="group p-4 rounded-2xl border border-zinc-50 hover:border-zinc-100 hover:bg-zinc-50/50 transition-all cursor-pointer">
                    <div className="flex items-center gap-2 mb-1.5">
                        {item.icon}
                        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-tighter">{item.label}</span>
                    </div>
                    <p className="font-bold text-zinc-800 group-hover:text-blue-600 transition-colors text-xs leading-tight">{item.title}</p>
                    <p className="text-[9px] text-zinc-400 mt-2 font-medium tracking-tight">Vues: {Math.floor(Math.random() * 500)} développeurs</p>
                </div>
                ))}
            </div>
          </div>
          
          <div className="bg-zinc-950 p-6 rounded-[2rem] text-white shadow-xl shadow-zinc-500/10">
            <h3 className="font-bold text-lg mb-2">Build Together 🤝</h3>
            <p className="text-zinc-500 text-xs mb-6 font-medium leading-relaxed">Créez un mini-groupe pour coder un projet commun ou réviser des algos.</p>
            <CreateGroupForm userId={userId} />
          </div>
        </div>
      </div>
    </div>
  );
}
