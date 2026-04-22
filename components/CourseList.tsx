import { BookOpen, ChevronRight, GraduationCap } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function CourseList() {
  const courses = await prisma.course.findMany({
    include: {
      _count: {
        select: { exercises: true }
      }
    },
    take: 3
  });

  return (
    <div className="bg-white p-6 rounded-[2.5rem] border border-zinc-100 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-bold text-xl text-zinc-900 tracking-tight">Tes Cours 📖</h3>
          <p className="text-zinc-400 text-xs font-medium">Continue d'apprendre pour gagner des points.</p>
        </div>
        <button className="text-[10px] font-black text-zinc-400 bg-zinc-50 px-3 py-1.5 rounded-xl uppercase hover:bg-zinc-100 transition-colors">
            Voir tout
        </button>
      </div>

      <div className="space-y-4">
        {courses.map((course) => (
          <div 
            key={course.id} 
            className="group flex items-center justify-between p-4 rounded-3xl border border-zinc-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-zinc-100 group-hover:scale-110 transition-transform">
                <BookOpen className="text-blue-500" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-zinc-800 group-hover:text-blue-600 transition-colors tracking-tight line-clamp-1">
                  {course.title}
                </h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                    <GraduationCap size={12} />
                    {course._count.exercises} Exercices
                  </div>
                  <span className="text-zinc-200">•</span>
                  <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">
                    Disponible
                  </span>
                </div>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
              <ChevronRight size={16} />
            </div>
          </div>
        ))}

        {courses.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-zinc-400 text-sm">Aucun cours disponible pour le moment.</p>
          </div>
        )}
      </div>
      
      <div className="mt-8 p-4 bg-zinc-900 rounded-[1.5rem] text-white overflow-hidden relative">
          <div className="relative z-10">
              <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">Astuce IA</p>
              <p className="text-xs font-medium text-zinc-300 leading-relaxed">
                  Complète tes exercices pour recharger tes points Gemini gratuitement !
              </p>
          </div>
          <Sparkles className="absolute -right-2 -bottom-2 text-white/5" size={60} />
      </div>
    </div>
  );
}
