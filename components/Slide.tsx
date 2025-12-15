
import React, { useState } from 'react';
import { SlideContent, SlideLayout, CardItem } from '../types';
import { CheckCircle2, X, Eye, Trophy, HelpCircle, AlertCircle, ArrowRight, Terminal, Network, Cpu, RefreshCcw } from 'lucide-react';
import { GLOSSARY } from '../constants';

interface SlideProps {
  content: SlideContent;
  isActive: boolean;
  onGlossaryClick: (term: string) => void;
  onGlossaryMouseEnter: (term: string, rect: DOMRect) => void;
  onGlossaryMouseLeave: () => void;
}

export const Slide: React.FC<SlideProps> = ({ 
  content, 
  isActive, 
  onGlossaryClick, 
  onGlossaryMouseEnter, 
  onGlossaryMouseLeave 
}) => {
  const [selectedCard, setSelectedCard] = useState<CardItem | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  
  // Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isQuizAnswered, setIsQuizAnswered] = useState(false);

  // Transition classes: Removed all opacity/fade transitions.
  const containerClasses = `
    relative w-full max-w-7xl aspect-video 
    rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(34,211,238,0.15)] 
    border border-accent/20 bg-slate-900/90 backdrop-blur-xl
    z-10
  `;

  // Dynamic Contextual Images using Pollinations AI
  const bodySnippet = content.body ? content.body.slice(0, 80) : '';
  const promptText = `${content.title} ${content.subtitle || ''} ${bodySnippet} futuristic sci-fi conceptual art masterpiece high resolution 8k cinematic lighting`;
  const encodedPrompt = encodeURIComponent(promptText);
  const seedParam = `&seed=${content.imageSeed || 42}`;
  
  // Use custom image if provided, otherwise generate
  const generatedUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1200&height=800&nologo=true&model=flux${seedParam}`;
  const generatedHeroUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1920&height=1080&nologo=true&model=flux${seedParam}`;
  
  const imageUrl = content.customImage || generatedUrl;
  const heroImageUrl = content.customImage || generatedHeroUrl;
  
  // Logic to determine if we should fit or cover the image
  // For custom diagrams (black text), we need a white background and object-contain
  const imgFitClass = content.customImage 
    ? 'object-contain p-6 bg-white' 
    : 'object-cover';

  const handleQuizAnswer = (optionIndex: number) => {
    if (isQuizAnswered) return;
    setSelectedOption(optionIndex);
    setIsQuizAnswered(true);
  };

  const resetQuizQuestion = () => {
    setSelectedOption(null);
    setIsQuizAnswered(false);
  };

  const nextQuizQuestion = () => {
    if (content.quiz && quizIndex < content.quiz.length - 1) {
      setQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsQuizAnswered(false);
    }
  };

  // Helper to highlight glossary terms
  const RichText: React.FC<{ text: string }> = ({ text }) => {
    if (!text) return null;

    const terms = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
    if (terms.length === 0) return <>{text}</>;

    const escapedTerms = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const pattern = new RegExp(`(?<=^|[\\s\\W])(${escapedTerms.join('|')})(?=$|[\\s\\W])`, 'gi');
    
    const parts = text.split(pattern);

    return (
      <>
        {parts.map((part, i) => {
          const matchedKey = terms.find(t => t.toLowerCase() === part.toLowerCase());
          if (matchedKey) {
            return (
              <span 
                key={i}
                onClick={(e) => { 
                  e.preventDefault(); 
                  e.stopPropagation(); 
                  onGlossaryClick(matchedKey); 
                }}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  onGlossaryMouseEnter(matchedKey, rect);
                }}
                onMouseLeave={onGlossaryMouseLeave}
                className="text-techBright font-semibold hover:text-white cursor-help border-b border-dashed border-techBright/50 hover:border-white transition-colors relative z-20 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]"
              >
                {part}
              </span>
            );
          }
          return part;
        })}
      </>
    );
  };

  // Background visual component used in all layouts
  const BackgroundVisualLayer = () => (
     <>
        <div 
            className="absolute inset-0 z-0 bg-cover bg-center opacity-10 mix-blend-luminosity blur-sm scale-105 pointer-events-none"
            style={{ backgroundImage: `url(${heroImageUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/80 to-slate-950 z-0 pointer-events-none" />
     </>
  );

  const renderLayout = () => {
    switch (content.layout) {
      case SlideLayout.HERO:
        return (
          <div className="w-full h-full flex items-center p-0 relative overflow-hidden group bg-slate-950">
             <div 
                className="absolute inset-0 z-0 bg-cover bg-center opacity-40 mix-blend-overlay"
                style={{ backgroundImage: `url(${heroImageUrl})` }}
             />
             <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-900/50 z-10" />
             <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.1)_1px,transparent_1px)] bg-[size:60px_60px] z-0 opacity-30" />

             <div className="relative z-20 w-full max-w-7xl mx-auto px-16 grid grid-cols-2 gap-16 items-center">
                <div className="flex flex-col items-start text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/40 text-accent mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                        {content.icon ? <content.icon size={18} /> : <Cpu size={18} />}
                        <span className="text-sm font-bold tracking-widest uppercase">Guide 2025</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white leading-[1.1] drop-shadow-2xl">
                      <RichText text={content.title} />
                    </h1>
                    <div className="h-1 w-32 bg-gradient-to-r from-techBright to-accentSecondary mb-10 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                    <p className="text-2xl md:text-3xl text-techBright font-medium leading-relaxed mb-12 max-w-xl text-glow">
                      <RichText text={content.subtitle || ''} />
                    </p>
                    <div className="p-8 bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl relative overflow-hidden group-hover:border-accent/30 transition-colors">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
                        <p className="text-xl text-slate-100 font-light whitespace-pre-wrap">
                          <RichText text={content.body} />
                        </p>
                    </div>
                </div>
                <div className="relative h-full flex items-center justify-center">
                   <div className="relative w-[500px] h-[500px]">
                      <div className="absolute inset-0 bg-accent/10 rounded-full blur-[80px] animate-pulse-slow" />
                      <Network className="w-full h-full text-accent/20 absolute inset-0 animate-spin-slow" strokeWidth={0.5} />
                      <div className="absolute inset-10 border border-accent/30 rounded-full animate-ping [animation-duration:4s]" />
                   </div>
                </div>
             </div>
          </div>
        );

      case SlideLayout.CENTERED_TEXT:
        return (
          <div className="w-full h-full flex flex-col justify-center items-center p-16 md:p-24 relative overflow-hidden bg-slate-950">
             <BackgroundVisualLayer />
             <div className="max-w-5xl mx-auto relative z-10 text-center">
                {content.icon && (
                    <div className="w-24 h-24 mx-auto mb-10 flex items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-accent/20 shadow-[0_0_40px_rgba(14,165,233,0.2)]">
                        <content.icon className={`w-12 h-12 ${content.accentColor || 'text-techBright'}`} />
                    </div>
                )}
                <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-10 text-white text-glow">
                  <RichText text={content.title} />
                </h2>
                {content.subtitle && <h3 className="text-3xl text-slate-300 font-light mb-8"><RichText text={content.subtitle} /></h3>}
                {content.body && (
                  <p className="text-2xl md:text-3xl text-slate-200 font-light leading-relaxed max-w-4xl mx-auto border-t border-white/10 pt-10">
                    <RichText text={content.body} />
                  </p>
                )}
             </div>
          </div>
        );

      case SlideLayout.SPLIT_IMAGE_RIGHT:
      case SlideLayout.SPLIT_IMAGE_LEFT:
        const isRight = content.layout === SlideLayout.SPLIT_IMAGE_RIGHT;
        return (
          <div className="w-full h-full grid grid-cols-2 bg-slate-950">
            {isRight ? (
               <>
                <div className="p-16 flex flex-col justify-center relative overflow-y-auto max-h-full scrollbar-thin scrollbar-thumb-accent/20">
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            {content.icon && <content.icon className="w-6 h-6 text-accent" />}
                            <span className="text-sm font-bold tracking-[0.2em] text-accent uppercase">Concept</span>
                        </div>
                        <h2 className="text-5xl font-bold text-white leading-tight mb-4 text-glow"><RichText text={content.title} /></h2>
                        {content.subtitle && <h3 className="text-2xl text-slate-400 font-light mb-8 border-b border-white/5 pb-4"><RichText text={content.subtitle} /></h3>}
                        <p className="text-xl text-slate-200 leading-relaxed mb-8"><RichText text={content.body} /></p>
                        {content.bullets && (
                            <ul className="space-y-4">
                            {content.bullets.map((bullet, idx) => (
                                <li key={idx} className="flex items-start gap-4 p-4 rounded-xl border border-transparent hover:bg-white/5 hover:border-accent/30 cursor-default group">
                                <div className="mt-1 p-1 rounded bg-accent/10 border border-accent/30"><CheckCircle2 className="w-4 h-4 text-accent" /></div>
                                <span className="text-slate-300 text-lg group-hover:text-white transition-colors"><RichText text={bullet} /></span>
                                </li>
                            ))}
                            </ul>
                        )}
                    </div>
                </div>
                <div className="relative h-full overflow-hidden border-l border-white/10 bg-slate-950 flex items-center justify-center">
                    <img src={imageUrl} alt={content.title} className={`absolute inset-0 w-full h-full ${imgFitClass}`} />
                    {!content.customImage && <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />}
                </div>
               </>
            ) : (
               <>
                <div className="relative h-full overflow-hidden border-r border-white/10 bg-slate-950 flex items-center justify-center">
                    <img src={imageUrl} alt={content.title} className={`absolute inset-0 w-full h-full ${imgFitClass}`} />
                    {!content.customImage && <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay pointer-events-none" />}
                    {!content.customImage && <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 to-slate-950 pointer-events-none" />}
                </div>
                <div className="p-16 flex flex-col justify-center relative bg-slate-900/40 overflow-y-auto max-h-full scrollbar-thin scrollbar-thumb-accent/20">
                    <div className="flex items-center gap-3 mb-6">
                        {content.icon && <content.icon className="w-8 h-8 text-accentSecondary" />}
                    </div>
                    <h2 className="text-5xl font-bold text-white leading-tight mb-4 text-glow"><RichText text={content.title} /></h2>
                    {content.subtitle && <h3 className="text-2xl font-light mb-8 text-slate-400"><RichText text={content.subtitle} /></h3>}
                    <p className="text-xl text-slate-300 leading-relaxed mb-8"><RichText text={content.body} /></p>
                    {content.bullets && (
                        <div className="grid gap-3">
                        {content.bullets.map((bullet, idx) => (
                            <div key={idx} className="p-5 bg-slate-800/40 border-l-2 border-slate-700 hover:border-accent hover:bg-slate-800/80 cursor-default group">
                            <p className="text-slate-300 text-lg group-hover:text-white transition-colors"><RichText text={bullet} /></p>
                            </div>
                        ))}
                        </div>
                    )}
                </div>
               </>
            )}
          </div>
        );

      case SlideLayout.GRID_CARDS:
        const itemCount = content.cards ? content.cards.length : (content.bullets?.length || 0);
        let gridCols = 'grid-cols-3';
        if (itemCount === 2 || itemCount === 4) gridCols = 'grid-cols-2';
        if (itemCount > 6) gridCols = 'grid-cols-4';

        return (
          <div className="w-full h-full flex flex-col p-12 bg-slate-950 relative overflow-hidden">
             <BackgroundVisualLayer />
             <div className="text-center mb-10 max-w-4xl mx-auto shrink-0 z-10 relative">
                {content.icon && (
                    <div className="inline-block p-3 rounded-xl bg-accent/10 border border-accent/30 mb-4 shadow-[0_0_20px_rgba(14,165,233,0.3)]">
                        <content.icon className="w-8 h-8 text-accent" />
                    </div>
                )}
                <h2 className="text-5xl font-bold mb-3 text-white text-glow"><RichText text={content.title} /></h2>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto"><RichText text={content.body} /></p>
             </div>
             
             {content.cards ? (
                <div className={`grid ${gridCols} gap-6 h-full content-center pb-4 z-10 max-w-7xl mx-auto w-full`}>
                  {content.cards.map((card, idx) => (
                    <button key={idx} onClick={() => setSelectedCard(card)} className="text-left p-6 relative overflow-hidden bg-slate-900/70 backdrop-blur-md rounded-2xl border border-white/10 hover:border-accent/80 hover:bg-slate-800/90 hover:shadow-[0_0_40px_rgba(14,165,233,0.2)] flex flex-col transition-all duration-300 group cursor-pointer h-full justify-between">
                       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                       <div>
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-8 h-8 rounded-lg bg-slate-950 border border-white/10 flex items-center justify-center text-accent font-mono text-sm group-hover:border-accent group-hover:text-white transition-colors">{idx + 1}</div>
                            <ArrowRight size={16} className="text-slate-600 group-hover:text-accent -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-techBright transition-colors leading-tight"><RichText text={card.title} /></h3>
                        <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-200 transition-colors"><RichText text={card.description} /></p>
                       </div>
                    </button>
                  ))}
                </div>
             ) : null}

             {selectedCard && (
               <div className="absolute inset-0 z-50 flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setSelectedCard(null)} />
                  <div className="relative bg-slate-900 border border-accent/30 rounded-3xl p-10 max-w-2xl w-full shadow-[0_0_60px_rgba(14,165,233,0.3)] animate-fade-in-up ring-1 ring-white/10">
                    <button onClick={() => setSelectedCard(null)} className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"><X size={24} /></button>
                    <h2 className="text-4xl font-bold text-white mb-4 text-center text-glow"><RichText text={selectedCard.title} /></h2>
                    <div className="bg-slate-950/50 p-6 rounded-xl border border-white/5 font-light text-lg text-slate-200 leading-relaxed shadow-inner"><RichText text={selectedCard.detailedText} /></div>
                  </div>
               </div>
             )}
          </div>
        );

      case SlideLayout.EXERCISE:
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-12 bg-slate-950 relative overflow-hidden">
             <BackgroundVisualLayer />
             <div className="relative z-10 w-full max-w-5xl flex flex-col h-full justify-center">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/30"><Trophy className="w-8 h-8 text-yellow-500" /></div>
                  <h2 className="text-4xl md:text-5xl font-bold text-white font-mono mt-1"><RichText text={content.title} /></h2>
                </div>
                <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-xl p-8 mb-6 font-mono shadow-2xl relative overflow-hidden">
                   <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500" />
                   <p className="text-xl md:text-2xl text-slate-200 leading-relaxed relative z-10"><span className="text-accent mr-3">{'>'}</span><RichText text={content.body} /></p>
                </div>
                <div className="flex flex-col items-center mt-6">
                  {!showSolution ? (
                    <button onClick={() => setShowSolution(true)} className="group px-10 py-5 bg-slate-800 hover:bg-accent border border-slate-600 hover:border-accent rounded-xl text-slate-300 font-mono font-bold hover:text-white transition-all shadow-lg">Execute Solution</button>
                  ) : (
                    <div className="w-full animate-fade-in-up">
                      <div className="bg-black/90 border border-green-500/40 rounded-xl p-8 relative overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.1)]">
                        <div className="relative z-10">
                           <div className="flex items-center gap-2 mb-4 opacity-70 border-b border-green-500/20 pb-2"><Terminal size={16} className="text-green-400" /><span className="text-xs font-mono text-green-400/80 uppercase">system_log.txt</span></div>
                           <p className="text-lg md:text-xl text-green-50 font-mono leading-relaxed whitespace-pre-wrap"><RichText text={content.solution || "Soluzione non disponibile."} /></p>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); setShowSolution(false); }} className="absolute top-4 right-4 text-xs text-slate-500 hover:text-white uppercase font-mono flex items-center gap-1 bg-white/5 hover:bg-white/10 px-3 py-1 rounded-full transition-colors"><RefreshCcw size={14} /> Reset Simulation</button>
                      </div>
                    </div>
                  )}
                </div>
             </div>
          </div>
        );

      case SlideLayout.QUIZ:
        if (!content.quiz || content.quiz.length === 0) return null;
        const currentQuestion = content.quiz[quizIndex];
        const isCorrect = selectedOption === currentQuestion.correctIndex;
        const isLastQuestion = quizIndex === content.quiz.length - 1;

        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-slate-950 relative">
             <BackgroundVisualLayer />
             <div className="relative z-10 w-full max-w-3xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-accentSecondary/10 border border-accentSecondary/30 rounded-full text-accentSecondary mb-4">
                    <HelpCircle size={18} />
                    <span className="text-sm font-bold uppercase tracking-wider">Ethics Check v1.0</span>
                  </div>
                  <h2 className="text-4xl font-bold text-white mb-2"><RichText text={content.title} /></h2>
                  <p className="text-slate-400 text-lg"><RichText text={content.subtitle || ''} /></p>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl relative">
                  <div className="mb-8 border-b border-white/10 pb-6">
                    <h3 className="text-xl text-white font-medium leading-relaxed"><RichText text={currentQuestion.scenario} /></h3>
                  </div>
                  <div className="grid gap-4 mb-8">
                    {currentQuestion.options.map((option, idx) => {
                      let btnClass = "p-5 text-left rounded-xl border transition-all duration-200 flex items-center justify-between group ";
                      if (isQuizAnswered) {
                        if (idx === selectedOption) {
                           // If correct -> Green. If wrong -> Red.
                           btnClass += isCorrect ? "bg-green-500/10 border-green-500 text-green-200" : "bg-red-500/10 border-red-500 text-red-200";
                        } else {
                           btnClass += "bg-slate-950/50 border-white/5 text-slate-600 opacity-50";
                        }
                      } else {
                        btnClass += "bg-slate-800/50 border-white/5 text-slate-300 hover:bg-slate-800 hover:border-accent hover:text-white";
                      }
                      return (
                        <button key={idx} onClick={() => handleQuizAnswer(idx)} disabled={isQuizAnswered} className={btnClass}>
                          <span className="flex-1 font-medium"><RichText text={option} /></span>
                          {isQuizAnswered && idx === selectedOption && !isCorrect && <AlertCircle className="w-5 h-5 text-red-400" />}
                          {isQuizAnswered && idx === selectedOption && isCorrect && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                        </button>
                      );
                    })}
                  </div>
                  {isQuizAnswered && (
                    <div className={`animate-fade-in-up bg-slate-950 rounded-xl p-6 border-l-4 shadow-inner ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                      {!isCorrect ? (
                        <>
                            <div className="flex items-center gap-2 mb-2"><span className="font-bold text-lg text-red-400">Access Denied</span></div>
                            <p className="text-slate-400 mb-6 leading-relaxed italic">Selezione errata. Rivedi i parametri e riprova.</p>
                            <div className="flex justify-end">
                                <button onClick={resetQuizQuestion} className="flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all uppercase tracking-wide text-sm bg-red-500/10 text-red-400 border border-red-500/50 hover:bg-red-500 hover:text-white"><RefreshCcw size={16} /> Riprova</button>
                            </div>
                        </>
                      ) : (
                        <>
                            <div className="flex items-center gap-2 mb-2"><span className="font-bold text-lg text-green-400">Access Granted</span></div>
                            <p className="text-slate-300 mb-6 leading-relaxed"><RichText text={currentQuestion.explanation} /></p>
                            <div className="flex justify-end">
                                <button onClick={nextQuizQuestion} disabled={isLastQuestion} className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all uppercase tracking-wide text-sm ${isLastQuestion ? 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50' : 'bg-white text-black hover:bg-accent hover:text-white'}`}>Next Module <ArrowRight size={16} /></button>
                            </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
             </div>
          </div>
        );

      case SlideLayout.CONCLUSION:
        return (
          <div className="w-full h-full flex flex-col justify-center items-center text-center p-12 relative overflow-hidden bg-slate-950">
             <BackgroundVisualLayer />
             <div className="max-w-4xl z-10 relative">
                <h2 className="text-7xl font-bold mb-8 text-white text-glow"><RichText text={content.title} /></h2>
                <h3 className="text-4xl text-slate-300 font-light mb-10"><RichText text={content.subtitle || ''} /></h3>
                <p className="text-2xl text-slate-400 leading-relaxed max-w-3xl mx-auto mb-12"><RichText text={content.body} /></p>
                <button onClick={() => document.getElementById(content.id)?.parentElement?.scrollTo({ top: 0, behavior: 'smooth'})} className="px-12 py-5 bg-white text-slate-950 text-lg font-bold rounded-full hover:bg-accent hover:text-white hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] uppercase tracking-widest">Ricomincia</button>
             </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <section id={content.id} className="h-screen w-full snap-center flex items-center justify-center p-4 md:p-8 perspective-1000">
      <div className={containerClasses}>{renderLayout()}</div>
    </section>
  );
};
