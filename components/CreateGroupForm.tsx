"use client";

import { createGroup } from "@/app/actions/groups";
import { useState } from "react";
import { Users, X, Loader2 } from "lucide-react";

export default function CreateGroupForm({ userId }: { userId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    const result = await createGroup(formData);
    setIsLoading(false);
    if (result.success) {
      setIsOpen(false);
      alert("Groupe créé avec succès !");
    } else {
      alert(result.error);
    }
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full py-3 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition shadow-lg flex items-center justify-center gap-2"
      >
        <Users size={20} />
        Créer un mini-groupe d'étude
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold text-zinc-900">Nouveau Groupe</h3>
              <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-zinc-600 transition">
                <X size={24} />
              </button>
            </div>
            
            <form action={handleSubmit} className="p-6 space-y-4">
              <input type="hidden" name="userId" value={userId} />
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Nom du groupe</label>
                <input 
                  name="name" 
                  required
                  placeholder="ex: Révision de Géographie" 
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
              </div>

              <div className="flex items-center gap-3 py-2">
                <input type="checkbox" name="isPrivate" id="isPrivate" className="w-5 h-5 rounded accent-blue-600" />
                <label htmlFor="isPrivate" className="text-sm text-zinc-600">Groupe privé (sur invitation)</label>
              </div>

              <button 
                disabled={isLoading}
                type="submit"
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="animate-spin" size={20} />}
                {isLoading ? "Création..." : "Lancer le groupe"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
