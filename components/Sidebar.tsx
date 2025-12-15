
import React, { useState } from 'react';
import { SLIDES } from '../constants';
import { Menu, X, Book, PanelLeftClose, PanelLeftOpen, Download, FileCode, Printer, CheckSquare, Square } from 'lucide-react';

interface SidebarProps {
  activeId: string;
  onToggleGlossary: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, onToggleGlossary, isOpen, onToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  
  const [selectedLessons, setSelectedLessons] = useState({
    m1: true,
    m2: true,
    m3: true,
    m4: true,
    m5: true
  });

  const lessonLabels = {
    m1: 'Foundations (Slides 2-9)',
    m2: 'Mechanics (Slides 10-18)',
    m3: 'Multimodality (Slides 19-24)',
    m4: 'Architectures (Slides 25-33)',
    m5: 'Future & Ethics (Slides 34-40)'
  };

  const scrollToSlide = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  const handlePrintPDF = () => {
    setShowExportModal(false);
    setTimeout(() => { window.print(); }, 500);
  };

  const handleDownloadHTML = () => {
    const slidesToExport = SLIDES.filter(slide => {
        if (slide.id === 'intro' || slide.id.startsWith('m1')) return selectedLessons.m1;
        if (slide.id.startsWith('m2')) return selectedLessons.m2;
        if (slide.id.startsWith('m3')) return selectedLessons.m3;
        if (slide.id.startsWith('m4')) return selectedLessons.m4;
        if (slide.id.startsWith('m5') || slide.id === 'end') return selectedLessons.m5;
        return false;
    });

    const headContent = `
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>GenAI Guide 2025 - Export</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <script>
        tailwind.config = {
          theme: {
            extend: {
              fontFamily: { sans: ['Inter', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] },
              colors: {
                background: '#020617', surface: '#0f172a', surfaceHighlight: '#1e293b',
                accent: '#38bdf8', accentSecondary: '#818cf8', techGlow: '#22d3ee', techBright: '#67e8f9',
              },
              backgroundImage: { 'tech-gradient': 'linear-gradient(to bottom right, #020617, #0f172a, #172554)' }
            }
          }
        }
      </script>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=JetBrains+Mono:wght@400;700&display=swap');
        body { background-color: #020617; color: #f1f5f9; font-family: 'Inter', sans-serif; }
        .text-glow { text-shadow: 0 0 15px rgba(34, 211, 238, 0.6); }
        section { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2rem; border-bottom: 1px solid #1e293b; background-color: #020617; }
        /* Brighter Tech Pattern */
        .bg-tech-grid {
            background-image: linear-gradient(rgba(34, 211, 238, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.07) 1px, transparent 1px);
            background-size: 50px 50px;
        }
      </style>
    `;

    const getImageUrl = (content: any, isHero = false) => {
       if (content.customImage) return content.customImage;
       const bodySnippet = content.body ? content.body.slice(0, 80) : '';
       const promptText = `${content.title} ${content.subtitle || ''} ${bodySnippet} futuristic sci-fi conceptual art masterpiece high resolution 8k cinematic lighting`;
       const encodedPrompt = encodeURIComponent(promptText);
       return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${isHero ? 1920 : 1200}&height=${isHero ? 1080 : 800}&nologo=true&model=flux`;
    };

    const slidesHtml = slidesToExport.map((slide, idx) => {
      const heroUrl = getImageUrl(slide, true);
      const imageUrl = getImageUrl(slide, false);
      const imgFitClass = slide.customImage ? 'object-contain p-6 bg-white' : 'object-cover';

      let innerContent = '';
      if (slide.layout === 'HERO') {
          innerContent = `
            <div class="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div class="flex flex-col items-start text-left">
                    <div class="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/40 text-accent mb-8 uppercase text-sm font-bold tracking-widest">Guide 2025</div>
                    <h1 class="text-5xl md:text-7xl font-bold mb-8 text-white leading-tight text-glow">${slide.title}</h1>
                    <div class="h-1 w-32 bg-gradient-to-r from-techBright to-accentSecondary mb-10 rounded-full"></div>
                    <p class="text-2xl md:text-3xl text-techBright font-medium leading-relaxed mb-12">${slide.subtitle || ''}</p>
                    <div class="p-8 bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/10 border-l-4 border-l-accent"><p class="text-xl text-slate-100 font-light whitespace-pre-wrap">${slide.body}</p></div>
                </div>
            </div>`;
      } else if (slide.layout === 'SPLIT_IMAGE_RIGHT' || slide.layout === 'SPLIT_IMAGE_LEFT') {
          // Force opaque background for readability using standard Tailwind classes
          innerContent = `
            <div class="w-full max-w-7xl h-auto grid grid-cols-1 md:grid-cols-2 bg-slate-900 rounded-3xl overflow-hidden border border-accent/20 shadow-2xl">
                 ${slide.layout === 'SPLIT_IMAGE_LEFT' ? `<div class="h-96 md:h-auto bg-slate-950 flex items-center justify-center"><img src="${imageUrl}" class="w-full h-full ${imgFitClass}"/></div>` : ''}
                <div class="p-12 flex flex-col justify-center bg-slate-900 relative z-10 text-white">
                    <h2 class="text-4xl font-bold mb-4 text-glow">${slide.title}</h2>
                    ${slide.subtitle ? `<h3 class="text-xl text-slate-300 font-light mb-8 pb-4 border-b border-white/10">${slide.subtitle}</h3>` : ''}
                    <p class="text-lg leading-relaxed mb-8 whitespace-pre-wrap text-slate-100">${slide.body}</p>
                    ${slide.bullets ? `<ul class="space-y-3">${slide.bullets.map((b: string) => `<li class="text-slate-200 p-3 bg-white/5 rounded border border-white/5">✓ ${b}</li>`).join('')}</ul>` : ''}
                </div>
                ${slide.layout === 'SPLIT_IMAGE_RIGHT' ? `<div class="h-96 md:h-auto bg-slate-950 flex items-center justify-center"><img src="${imageUrl}" class="w-full h-full ${imgFitClass}"/></div>` : ''}
            </div>`;
      } else {
          // Fallback for other layouts (centered, grid, etc)
          innerContent = `
             <div class="max-w-4xl mx-auto text-center z-10 relative">
                 <h2 class="text-6xl font-bold mb-8 text-white text-glow">${slide.title}</h2>
                 <p class="text-2xl text-slate-200 leading-relaxed border-t border-white/10 pt-10 whitespace-pre-wrap">${slide.body}</p>
             </div>`;
      }

      return `<section><div class="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none"></div>${innerContent}</section>`;
    }).join('\n');

    const fullHtml = `<!DOCTYPE html><html lang="en"><head>${headContent}</head><body>${slidesHtml}</body></html>`;
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'GenAI_Guide_2025.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowExportModal(false);
  };

  const toggleLesson = (key: keyof typeof selectedLessons) => setSelectedLessons(prev => ({...prev, [key]: !prev[key]}));

  return (
    <>
      <nav className={`fixed left-0 top-0 bottom-0 w-64 bg-slate-950/80 backdrop-blur-md border-r border-white/5 flex-col z-40 overflow-hidden transition-transform duration-300 hidden xl:flex ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
             <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-accent/10 rounded border border-accent/20 flex items-center justify-center"><Book className="w-4 h-4 text-accent" /></div>
                 <span className="font-bold text-white tracking-widest text-sm uppercase">Index</span>
             </div>
             <button onClick={onToggle} className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"><PanelLeftClose size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
            {SLIDES.map((slide, index) => (
            <button key={slide.id} onClick={() => scrollToSlide(slide.id)} className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all duration-200 group flex items-start gap-3 ${activeId === slide.id ? 'bg-accent/10 text-white border border-accent/20 shadow-[0_0_15px_rgba(14,165,233,0.1)]' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}>
                <span className={`font-mono text-xs mt-0.5 ${activeId === slide.id ? 'text-accent' : 'text-slate-600'}`}>{(index + 1).toString().padStart(2, '0')}</span>
                <span className="font-medium leading-tight truncate">{slide.title}</span>
            </button>
            ))}
        </div>
        <div className="p-4 border-t border-white/5 bg-slate-900/30 flex flex-col gap-2">
            <button onClick={onToggleGlossary} className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-accent/50 rounded-lg text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2 group">
                <Book size={16} className="group-hover:text-accent transition-colors" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider">Glossario</span>
            </button>
            <button onClick={() => setShowExportModal(true)} className="w-full py-3 px-4 bg-slate-900 hover:bg-accent/10 border border-slate-700 hover:border-accent/50 rounded-lg text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2 group">
                <Download size={16} className="group-hover:text-accent transition-colors" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider">Export</span>
            </button>
        </div>
      </nav>

      {showExportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setShowExportModal(false)} />
            <div className="relative bg-slate-900 border border-accent/30 rounded-2xl shadow-2xl p-8 max-w-md w-full">
                <button onClick={() => setShowExportModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X size={20} /></button>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><Download className="text-accent" /> Export Options</h2>
                <div className="mb-8 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
                        <Printer className="text-white w-8 h-8" /><span className="text-white font-bold">PDF Print</span>
                        <button onClick={handlePrintPDF} className="mt-2 w-full py-2 bg-white text-black text-xs font-bold uppercase rounded hover:bg-accent hover:text-white">Print PDF</button>
                    </div>
                    <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
                        <FileCode className="text-accent w-8 h-8" /><span className="text-white font-bold">HTML File</span>
                    </div>
                </div>
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Select Modules (HTML Only)</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700">
                        {Object.entries(lessonLabels).map(([key, label]) => (
                            <button key={key} onClick={() => toggleLesson(key as keyof typeof selectedLessons)} className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${selectedLessons[key as keyof typeof selectedLessons] ? 'bg-accent/10 border-accent/40' : 'bg-slate-950 border-white/10'}`}>
                                <span className="text-sm text-white">{label}</span>
                                {selectedLessons[key as keyof typeof selectedLessons] ? <CheckSquare className="text-accent w-5 h-5" /> : <Square className="text-slate-600 w-5 h-5" />}
                            </button>
                        ))}
                    </div>
                </div>
                <button onClick={handleDownloadHTML} className="w-full py-4 bg-accent text-slate-900 font-bold uppercase tracking-widest rounded-xl hover:bg-techBright hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all">Download HTML Package</button>
            </div>
        </div>
      )}

      <button onClick={onToggle} className={`fixed top-4 left-4 z-40 p-2 bg-slate-900/90 backdrop-blur-md text-slate-300 hover:text-white rounded-lg border border-slate-700 hidden xl:flex ${isOpen ? 'opacity-0 pointer-events-none -translate-x-full' : 'opacity-100 translate-x-0'}`}><PanelLeftOpen size={24} /></button>
      <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="xl:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900/90 backdrop-blur-md text-white rounded-lg border border-slate-700">{isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-xl flex flex-col xl:hidden">
          <div className="p-6 border-b border-white/10 mt-12"><h2 className="text-xl font-bold text-white font-mono uppercase tracking-widest">Index</h2></div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {SLIDES.map((slide, index) => (
              <button key={slide.id} onClick={() => scrollToSlide(slide.id)} className={`w-full text-left text-lg font-medium transition-colors flex gap-4 ${activeId === slide.id ? 'text-accent' : 'text-slate-400'}`}>
                <span className="font-mono text-sm opacity-50 mt-1">{(index + 1).toString().padStart(2, '0')}</span>{slide.title}
              </button>
            ))}
          </div>
          <div className="p-6 border-t border-white/10 flex flex-col gap-3">
             <button onClick={() => { setIsMobileMenuOpen(false); onToggleGlossary(); }} className="w-full py-4 bg-accent/10 border border-accent/20 rounded-xl text-accent font-bold uppercase tracking-widest flex items-center justify-center gap-2"><Book size={20} /> Glossario</button>
             <button onClick={() => { setIsMobileMenuOpen(false); setShowExportModal(true); }} className="w-full py-4 bg-slate-800 border border-slate-700 rounded-xl text-white font-bold uppercase tracking-widest flex items-center justify-center gap-2"><Download size={20} /> Export</button>
          </div>
        </div>
      )}
    </>
  );
};
