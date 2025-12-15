
import React, { useState, useEffect, useRef } from 'react';
import { SLIDES, GLOSSARY } from './constants';
import { Slide } from './components/Slide';
import { Sidebar } from './components/Sidebar';
import { ChevronLeft, ChevronRight, BookOpen, X, Search } from 'lucide-react';

const App: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SLIDES[0].id);
  const [glossaryTerm, setGlossaryTerm] = useState<string | null>(null);
  const [tooltipState, setTooltipState] = useState<{ term: string, rect: DOMRect } | null>(null);
  const [inputSlideIndex, setInputSlideIndex] = useState<string>('1');
  
  // Persistent Glossary Sidebar State
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [glossarySearch, setGlossarySearch] = useState('');

  // Index Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Centralized scroll observation to determine active slide
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            const idx = SLIDES.findIndex(s => s.id === entry.target.id);
            if (idx !== -1) setInputSlideIndex((idx + 1).toString());
          }
        });
      },
      { 
        root: container,
        threshold: 0.5 
      }
    );

    const slides = container.querySelectorAll('section');
    slides.forEach(slide => observer.observe(slide));

    return () => observer.disconnect();
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement instanceof HTMLInputElement) return;
      if (e.key === 'Escape') {
        if (glossaryTerm) setGlossaryTerm(null);
        if (tooltipState) setTooltipState(null);
        if (isGlossaryOpen) setIsGlossaryOpen(false);
        return;
      }
      if (glossaryTerm || isGlossaryOpen) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') handleNavigation('next');
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') handleNavigation('prev');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeId, glossaryTerm, isGlossaryOpen]);

  const handleNavigation = (direction: 'prev' | 'next') => {
    const currentIndex = SLIDES.findIndex(s => s.id === activeId);
    let targetIndex = currentIndex;

    if (direction === 'prev' && currentIndex > 0) targetIndex = currentIndex - 1;
    else if (direction === 'next' && currentIndex < SLIDES.length - 1) targetIndex = currentIndex + 1;

    if (targetIndex !== currentIndex) {
      const targetSlide = SLIDES[targetIndex];
      const el = document.getElementById(targetSlide.id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleJumpToSlide = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const val = parseInt(inputSlideIndex, 10);
      if (!isNaN(val) && val >= 1 && val <= SLIDES.length) {
        const targetSlide = SLIDES[val - 1];
        const el = document.getElementById(targetSlide.id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          (e.target as HTMLInputElement).blur();
        }
      } else {
        const current = SLIDES.findIndex(s => s.id === activeId);
        setInputSlideIndex((current + 1).toString());
      }
    }
  };

  const handleInputBlur = () => {
      const val = parseInt(inputSlideIndex, 10);
      if (!isNaN(val) && val >= 1 && val <= SLIDES.length) {
        const targetSlide = SLIDES[val - 1];
        const el = document.getElementById(targetSlide.id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
          const current = SLIDES.findIndex(s => s.id === activeId);
          setInputSlideIndex((current + 1).toString());
      }
  };

  const currentIndex = SLIDES.findIndex(s => s.id === activeId);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === SLIDES.length - 1;

  return (
    <div id="app-container" className="h-screen w-screen bg-background text-slate-100 overflow-hidden relative selection:bg-accent selection:text-white">
      {/* Hi-Tech Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-tech-grid">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
      </div>

      <Sidebar 
        activeId={activeId} 
        onToggleGlossary={() => { setIsGlossaryOpen(true); setTooltipState(null); }}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main 
        ref={scrollContainerRef}
        onScroll={() => setTooltipState(null)}
        className={`h-full w-full overflow-y-auto snap-y snap-mandatory scroll-smooth relative z-10 transition-[padding] duration-300 ease-in-out ${isSidebarOpen ? 'xl:pl-64' : 'xl:pl-0'}`}
        style={{ scrollBehavior: 'smooth' }}
      >
        {SLIDES.map((slide) => (
          <Slide 
            key={slide.id} 
            content={slide} 
            isActive={slide.id === activeId}
            onGlossaryClick={(t) => { setGlossaryTerm(t); setTooltipState(null); }}
            onGlossaryMouseEnter={(term, rect) => !isGlossaryOpen && setTooltipState({ term, rect })}
            onGlossaryMouseLeave={() => setTooltipState(null)}
          />
        ))}
      </main>

      {/* Persistent Glossary Sidebar */}
      <div className={`fixed inset-y-0 right-0 z-[100] w-full md:w-[450px] bg-slate-950/95 backdrop-blur-xl border-l border-accent/20 shadow-[0_0_50px_rgba(0,0,0,0.8)] transform transition-transform duration-500 flex flex-col ${isGlossaryOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-slate-900/50">
              <div className="flex items-center gap-3">
                  <BookOpen className="text-accent w-6 h-6" />
                  <h2 className="text-xl font-bold text-white font-mono tracking-wide">AI_GLOSSARY</h2>
              </div>
              <button onClick={() => setIsGlossaryOpen(false)} className="p-2 text-slate-400 hover:text-white"><X size={24} /></button>
          </div>
          <div className="p-6 pb-2">
              <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                  <input type="text" placeholder="Search..." value={glossarySearch} onChange={(e) => setGlossarySearch(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-200" />
              </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 pt-2">
               <div className="flex flex-col gap-3">
                  {Object.entries(GLOSSARY)
                      .filter(([term, def]) => term.toLowerCase().includes(glossarySearch.toLowerCase()) || def.toLowerCase().includes(glossarySearch.toLowerCase()))
                      .sort((a, b) => a[0].localeCompare(b[0]))
                      .map(([term, def]) => (
                          <div key={term} className="p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-accent/40 hover:bg-slate-800/60 transition-all">
                              <h3 className="text-lg font-bold text-slate-200 mb-1">{term}</h3>
                              <p className="text-sm text-slate-400 font-light">{def}</p>
                          </div>
                      ))
                  }
               </div>
          </div>
      </div>
      {isGlossaryOpen && <div className="fixed inset-0 z-[90] bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsGlossaryOpen(false)} />}
      
      {/* Tooltip */}
      {tooltipState && !isGlossaryOpen && (
        <div className="fixed z-[70] pointer-events-none px-4 py-3 bg-slate-900/95 backdrop-blur-xl border border-accent/30 rounded-xl w-80 animate-fade-in" style={{ top: tooltipState.rect.top - 16, left: tooltipState.rect.left + (tooltipState.rect.width / 2), transform: 'translate(-50%, -100%)' }}>
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10">
             <BookOpen size={14} className="text-accent" />
             <span className="text-accent font-bold text-xs uppercase tracking-widest font-mono">{tooltipState.term}</span>
          </div>
          <div className="text-xs text-slate-300 leading-relaxed">{GLOSSARY[tooltipState.term]}</div>
        </div>
      )}

      {/* Modal Overlay */}
      {glossaryTerm && !isGlossaryOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setGlossaryTerm(null)} />
          <div className="relative bg-slate-900 border border-accent/30 rounded-2xl p-8 max-w-lg w-full animate-fade-in-up">
            <button onClick={() => setGlossaryTerm(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X size={20} /></button>
            <h3 className="text-2xl font-bold text-white mb-4">{glossaryTerm}</h3>
            <p className="text-lg text-slate-300 font-light">{GLOSSARY[glossaryTerm]}</p>
          </div>
        </div>
      )}

      {/* Slide Counter */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 p-1.5 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-lg">
          <input type="number" min="1" max={SLIDES.length} value={inputSlideIndex} onChange={(e) => setInputSlideIndex(e.target.value)} onKeyDown={handleJumpToSlide} onBlur={handleInputBlur} className="w-10 bg-transparent text-center font-mono text-xs text-accent focus:outline-none" />
          <span className="text-slate-600 font-mono text-xs">/ {SLIDES.length}</span>
      </div>

      {/* Nav Arrows */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 transition-all duration-300 ${isSidebarOpen ? 'xl:ml-32' : 'xl:ml-0'}`}>
        <button onClick={() => handleNavigation('prev')} disabled={isFirst} className={`p-3 rounded-full bg-slate-900/50 backdrop-blur-sm border border-white/5 ${isFirst ? 'opacity-0' : 'hover:bg-accent/20 text-white'}`}><ChevronLeft size={24} /></button>
        <button onClick={() => handleNavigation('next')} disabled={isLast} className={`p-3 rounded-full bg-slate-900/50 backdrop-blur-sm border border-white/5 ${isLast ? 'opacity-0' : 'hover:bg-accent/20 text-white'}`}><ChevronRight size={24} /></button>
      </div>
    </div>
  );
};

export default App;
