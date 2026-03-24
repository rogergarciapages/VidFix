"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronRight, 
  ChevronLeft, 
  Upload, 
  Sparkles, 
  Music, 
  Monitor, 
  Smartphone,
  Plus,
  Trash2,
  Check,
  Play
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const STYLES = [
  { id: "minimal", name: "Modern Minimal", color: "bg-braun-light-gray" },
  { id: "energetic", name: "High Energy", color: "bg-braun-orange" },
  { id: "luxury", name: "Premium Luxury", color: "bg-braun-dark" },
];

const MUSIC = [
  { id: "upbeat", name: "Upbeat Corporate" },
  { id: "lofi", name: "Lo-Fi Beats" },
  { id: "cinematic", name: "Cinematic Build" },
];

export default function NewProject() {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<{ id: string, url: string, text: string }[]>([
    { id: "1", url: "", text: "" }
  ]);
  const [formData, setFormData] = useState({
    name: "",
    style: "minimal",
    music: "upbeat",
    format: "tiktok"
  });

  const addImage = () => {
    if (images.length < 5) {
      setImages([...images, { id: Date.now().toString(), url: "", text: "" }]);
    }
  };

  const updateImage = (id: string, field: "url" | "text", value: string) => {
    setImages(images.map(img => img.id === id ? { ...img, [field]: value } : img));
  };

  const removeImage = (id: string) => {
    setImages(images.filter(img => img.id !== id));
  };

  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white border-b px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-braun-orange rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-black">VF</span>
            </div>
            <span className="text-xl font-bold tracking-tight">VidFix</span>
          </div>
          <div className="h-6 w-[1px] bg-black/10" />
          <h2 className="text-sm font-bold text-braun-gray uppercase tracking-widest">Project Wizard</h2>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="w-40 h-2 bg-braun-light-gray rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-braun-orange"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-xs font-black uppercase tracking-tighter">Step {step}/4</span>
          <button className="text-sm font-bold text-braun-dark hover:text-braun-orange transition-colors">Save Draft</button>
        </div>
      </header>

      <main className="pt-32 pb-40 px-6 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="space-y-4 text-center">
                <h1 className="text-5xl font-black tracking-tighter">Start your project.</h1>
                <p className="text-braun-gray font-medium italic">What are we building today?</p>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-braun-gray px-4">Project Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Summer Collection Launch"
                  className="w-full text-2xl font-bold p-8 rounded-[2.5rem] bg-braun-light-gray/30 border-2 border-transparent focus:border-braun-orange focus:bg-white outline-none transition-all placeholder:text-black/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setFormData({ ...formData, format: "tiktok" })}
                  className={`p-8 rounded-[2.5rem] border-2 transition-all flex items-center gap-4 ${formData.format === "tiktok" ? "border-braun-orange bg-braun-orange/5" : "border-black/5 hover:border-black/10"}`}
                >
                  <Smartphone className={`w-8 h-8 ${formData.format === "tiktok" ? "text-braun-orange" : "text-braun-gray"}`} />
                  <div className="text-left">
                    <p className="font-bold">TikTok / Reels</p>
                    <p className="text-xs text-braun-gray font-medium uppercase tracking-tight">9:16 Portrait</p>
                  </div>
                </button>
                <button 
                  onClick={() => setFormData({ ...formData, format: "youtube" })}
                  className={`p-8 rounded-[2.5rem] border-2 transition-all flex items-center gap-4 ${formData.format === "youtube" ? "border-braun-orange bg-braun-orange/5" : "border-black/5 hover:border-black/10"}`}
                >
                  <Monitor className={`w-8 h-8 ${formData.format === "youtube" ? "text-braun-orange" : "text-braun-gray"}`} />
                  <div className="text-left">
                    <p className="font-bold">YouTube / Feed</p>
                    <p className="text-xs text-braun-gray font-medium uppercase tracking-tight">16:9 Landscape</p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="space-y-4 text-center">
                <h1 className="text-5xl font-black tracking-tighter">Add your assets.</h1>
                <p className="text-braun-gray font-medium italic">Upload 2 to 5 images and add your punchy marketing text.</p>
              </div>
              
              <div className="space-y-6">
                {images.map((img, i) => (
                  <div key={img.id} className="grid grid-cols-[120px_1fr_auto] gap-6 items-start p-6 bg-braun-light-gray/20 rounded-[2rem] border border-black/5">
                    <div className="aspect-square bg-white rounded-3xl border-2 border-dashed border-black/10 flex items-center justify-center cursor-pointer hover:border-braun-orange transition-all overflow-hidden relative group">
                       {img.url ? <Image src={img.url} alt="" fill className="object-cover" /> : <Upload className="w-6 h-6 text-braun-gray group-hover:text-braun-orange" />}
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-wider text-braun-gray px-2">Image {i+1} Copy</label>
                       <textarea 
                        value={img.text}
                        onChange={(e) => updateImage(img.id, "text", e.target.value)}
                        placeholder="e.g. The fastest way to ship code."
                        className="w-full bg-white border border-black/5 rounded-2xl p-4 text-sm font-bold min-h-[80px] outline-none focus:ring-2 ring-braun-orange/20"
                       />
                       <p className="text-[10px] text-right text-braun-gray font-bold tracking-widest uppercase">{img.text.length}/80</p>
                    </div>
                    <button 
                      onClick={() => removeImage(img.id)}
                      className="p-3 text-braun-gray hover:text-red-500 hover:bg-red-50 rounded-xl mt-6"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                
                {images.length < 5 && (
                  <button 
                    onClick={addImage}
                    className="w-full py-4 rounded-3xl border-2 border-dashed border-black/10 text-braun-gray font-bold hover:border-braun-orange hover:text-braun-orange transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" /> Add another slide
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="space-y-4 text-center">
                <h1 className="text-5xl font-black tracking-tighter">Polish & Mood.</h1>
                <p className="text-braun-gray font-medium italic">Define the aesthetic and rhythm of your video.</p>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-braun-gray">Visual Style</label>
                  <div className="grid grid-cols-3 gap-4">
                    {STYLES.map((s) => (
                      <button 
                        key={s.id}
                        onClick={() => setFormData({ ...formData, style: s.id })}
                        className={`p-1 rounded-[1.5rem] bg-braun-light-gray transition-all ${formData.style === s.id ? "ring-2 ring-braun-orange" : "hover:ring-1 ring-black/10"}`}
                      >
                         <div className={`aspect-[4/3] rounded-[1.2rem] flex items-center justify-center ${s.color}`}>
                           <Sparkles className={`w-8 h-8 ${s.id === 'luxury' ? 'text-white' : 'text-braun-dark'}`} />
                         </div>
                         <p className="py-3 text-xs font-black uppercase tracking-widest">{s.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-braun-gray">Background Music</label>
                  <div className="space-y-2">
                    {MUSIC.map((m) => (
                      <button 
                         key={m.id}
                         onClick={() => setFormData({ ...formData, music: m.id })}
                         className={`w-full p-6 rounded-2xl border-2 flex items-center justify-between group transition-all ${formData.music === m.id ? "border-braun-orange bg-braun-orange/5" : "border-black/5 hover:border-black/10"}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-full ${formData.music === m.id ? "bg-braun-orange text-white" : "bg-braun-light-gray text-braun-gray group-hover:text-braun-dark"}`}>
                            <Music className="w-4 h-4" />
                          </div>
                          <p className="font-bold text-sm tracking-tight">{m.name}</p>
                        </div>
                        {formData.music === m.id && <div className="w-1.5 h-1.5 rounded-full bg-braun-orange" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="space-y-4 text-center">
                <h1 className="text-5xl font-black tracking-tighter italic text-braun-orange">Preview.</h1>
                <p className="text-braun-gray font-medium">Ready to start the deterministic rendering pipeline?</p>
              </div>

              <div className="bg-braun-light-gray/20 rounded-[3rem] p-12 space-y-8 border-2 border-dashed border-black/5">
                <div className="grid grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-braun-gray">Project</p>
                      <h4 className="text-3xl font-black">{formData.name || "Untitled Video"}</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-braun-gray">Format</p>
                        <p className="font-bold capitalize">{formData.format}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-braun-gray">Style</p>
                        <p className="font-bold capitalize">{formData.style}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {images.map((_, i) => (
                      <div key={i} className="w-12 h-12 bg-braun-orange/20 rounded-xl flex items-center justify-center font-black text-braun-orange">
                        {i+1}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-8 bg-braun-orange rounded-[2rem] text-white flex items-center justify-between">
                   <div className="space-y-1">
                     <p className="text-xs font-black uppercase tracking-widest opacity-60">Estimated Cost</p>
                     <p className="text-2xl font-black italic">1 Credit</p>
                   </div>
                   <div className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-xs font-bold ring-1 ring-white/30 truncate">
                      <Check className="w-3 h-3" /> Quota Available
                   </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Navigation */}
        <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t px-8 py-6 flex items-center justify-between">
           <button 
             onClick={() => setStep(s => Math.max(1, s - 1))}
             disabled={step === 1}
             className="flex items-center gap-2 text-sm font-bold text-braun-gray hover:text-braun-dark disabled:opacity-30 px-6 py-3 rounded-full transition-all"
           >
             <ChevronLeft className="w-5 h-5" /> Previous
           </button>

           <div className="flex gap-4">
             {step < 4 ? (
               <button 
                 onClick={() => setStep(s => s + 1)}
                 disabled={step === 1 && !formData.name}
                 className="flex items-center gap-2 text-sm font-black uppercase tracking-widest bg-braun-dark text-white px-8 py-4 rounded-full hover:bg-braun-orange transition-all disabled:opacity-50"
               >
                 Next Section <ChevronRight className="w-5 h-5" />
               </button>
             ) : (
               <button 
                 onClick={() => {}}
                 className="flex items-center gap-3 text-lg font-black italic bg-braun-orange text-white px-12 py-5 rounded-full hover:scale-[1.05] active:scale-95 transition-all shadow-xl shadow-braun-orange/30"
               >
                 <Play className="w-5 h-5 fill-current" /> Generate Video
               </button>
             )}
           </div>
        </div>
      </main>
    </div>
  );
}
