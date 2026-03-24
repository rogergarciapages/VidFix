"use client";

import { motion } from "framer-motion";
import { 
  Plus, 
  Settings, 
  CreditCard, 
  LogOut, 
  ChevronRight, 
  ExternalLink, 
  Clock, 
  CheckCircle, 
  Video,
  LayoutGrid,
  List,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const projects = [
  { id: 1, name: "Intro Campaign", status: "completed", date: "2026-03-20", thumbnail: "/hero.png" },
  { id: 2, name: "Product Launch", status: "processing", date: "2026-03-24", thumbnail: "/hero.png" },
  { id: 3, name: "Spring Sale", status: "completed", date: "2026-03-15", thumbnail: "/hero.png" },
];

export default function Dashboard() {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div className="min-h-screen bg-braun-light-gray/20 flex font-inter">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col hidden lg:flex">
        <div className="p-8 pb-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-braun-orange rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-black">VF</span>
            </div>
            <span className="text-xl font-bold tracking-tight">VidFix</span>
          </div>
        </div>
        
        <nav className="flex-grow px-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-braun-orange/10 text-braun-orange font-bold text-sm">
            <Video className="w-5 h-5" /> Projects
          </Link>
          <Link href="/dashboard/billing" className="flex items-center gap-3 px-4 py-3 rounded-2xl text-braun-gray hover:bg-black/5 font-medium text-sm transition-all">
            <CreditCard className="w-5 h-5" /> Billing
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 rounded-2xl text-braun-gray hover:bg-black/5 font-medium text-sm transition-all">
            <Settings className="w-5 h-5" /> Settings
          </Link>
        </nav>
        
        <div className="p-6">
          <div className="bg-braun-dark rounded-3xl p-6 text-white space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-braun-orange">Plan: Junior</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>Usage</span>
                <span>2/3 Videos</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="w-[66%] h-full bg-braun-orange rounded-full" />
              </div>
            </div>
            <button className="w-full py-2 bg-white text-braun-dark rounded-full text-xs font-bold hover:bg-braun-orange hover:text-white transition-all">
              Upgrade
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-grow p-8 md:p-12">
        <div className="max-w-6xl mx-auto space-y-12">
          <header className="flex items-center justify-between">
            <div className="space-y-1">
              <h1 className="text-4xl font-black tracking-tight">My Projects</h1>
              <p className="text-braun-gray text-sm font-medium italic">Manage and download your generated videos.</p>
            </div>
            
            <Link 
              href="/dashboard/new" 
              className="px-6 py-3.5 bg-braun-orange text-white rounded-full font-bold shadow-lg shadow-braun-orange/20 flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Plus className="w-5 h-5" /> New Project
            </Link>
          </header>

          <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setView("grid")}
                className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-white shadow-sm ring-1 ring-black/5 text-braun-dark" : "text-braun-gray hover:text-braun-dark"}`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setView("list")}
                className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-white shadow-sm ring-1 ring-black/5 text-braun-dark" : "text-braun-gray hover:text-braun-dark"}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-4 text-xs font-bold text-braun-gray uppercase tracking-widest">
              <span>Sort by: Latest</span>
            </div>
          </div>

          <div className={view === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-4"}>
            {projects.map((p) => (
              <motion.div 
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={view === "grid" ? "group cursor-pointer" : "flex items-center justify-between bg-white p-4 rounded-2xl border hover:shadow-md transition-all"}
              >
                {view === "grid" ? (
                  <div className="space-y-4">
                    <div className="relative aspect-video rounded-3xl overflow-hidden border bg-braun-light-gray">
                      <div className="absolute inset-0 bg-braun-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-all">
                          <ExternalLink className="w-5 h-5 text-braun-dark" />
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 z-20">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${p.status === "completed" ? "bg-green-500 text-white" : "bg-braun-orange text-white animate-pulse"}`}>
                          {p.status}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{p.name}</h4>
                      <p className="text-xs text-braun-gray font-medium uppercase tracking-tight">{p.date}</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-10 rounded-lg bg-braun-light-gray overflow-hidden"></div>
                      <h4 className="font-bold">{p.name}</h4>
                    </div>
                    <div className="flex items-center gap-8">
                       <span className="text-xs text-braun-gray font-bold uppercase">{p.date}</span>
                       <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${p.status === "completed" ? "text-green-600 bg-green-50" : "text-braun-orange animate-pulse"}`}>
                          {p.status}
                        </span>
                        <ChevronRight className="w-5 h-5 text-braun-gray" />
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>

          {projects.length === 0 && (
            <div className="py-40 text-center space-y-4 border-2 border-dashed rounded-[3rem] border-black/10">
              <div className="w-16 h-16 bg-braun-light-gray rounded-full flex items-center justify-center mx-auto mb-6">
                <Video className="w-8 h-8 text-braun-gray" />
              </div>
              <h3 className="text-xl font-bold">No projects yet</h3>
              <p className="text-braun-gray max-w-xs mx-auto">Create your first marketing video by clicking the button above.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
