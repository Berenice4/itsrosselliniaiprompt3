
import { SlideContent, SlideLayout } from './types';
import { 
  Sparkles, Brain, Cpu, Database, Bot, Network, Zap, Globe, Code, Layers, 
  Search, Rocket, Terminal, Scale, AlertCircle, Trophy, Type, Settings, 
  Eye, Camera, Wand2, Users, CheckCircle2, Lock, MessageSquare, GitBranch, 
  Cloud, Box, Binary, Mic, History, ChartBar, ScanEye, Video, AlertTriangle, Sliders,
  RefreshCcw, FileCode, Play, HelpCircle
} from 'lucide-react';

export const GLOSSARY: Record<string, string> = {
  "GPT": "Generative Pre-trained Transformer. Famiglia di modelli LLM che generano testo (Generative), pre-addestrati su vasti dati (Pre-trained) usando l'architettura Transformer.",
  "ChatGPT": "Applicazione di chat basata sul modello GPT, ottimizzata per il dialogo tramite RLHF.",
  "LLM": "Large Language Model. Modello di deep learning addestrato su immensi dataset per comprendere e generare testo.",
  "Transformer": "Architettura neurale (Google 2017) basata sull'Attention Mechanism, fondamentale per la GenAI.",
  "Token": "Unità fondamentale del testo per l'IA. 1000 token ≈ 750 parole.",
  "Embedding": "Rappresentazione numerica (vettoriale) di un concetto.",
  "Spazio Semantico": "Ambiente matematico multidimensionale dove la distanza tra vettori rappresenta la similarità di significato.",
  "Attention Mechanism": "Meccanismo che permette al modello di pesare l'importanza delle parole in relazione tra loro.",
  "Context Window": "La memoria a breve termine del modello (input + output) in una sessione.",
  "Temperature": "Parametro che regola la creatività/casualità dell'output. Alta = Creativa, Bassa = Precisa.",
  "Allucinazione": "Generazione di informazioni fattualmente errate con alta confidenza.",
  "RLHF": "Reinforcement Learning from Human Feedback. Allineamento del modello tramite feedback umano.",
  "Diffusion Model": "Modello che genera immagini rimuovendo progressivamente il rumore da un segnale casuale.",
  "CLIP": "Contrastive Language-Image Pre-training. Modello che connette testo e immagini nello stesso spazio semantico.",
  "ControlNet": "Tecnica per aggiungere vincoli spaziali (es. pose, bordi) alla generazione di immagini.",
  "IP-Adapter": "Image Prompt Adapter. Permette di usare immagini come prompt per trasferire stile o contenuto.",
  "Latent Space": "Spazio compresso dove il modello manipola le caratteristiche astratte dei dati.",
  "RAG": "Retrieval-Augmented Generation. Iniezione di dati esterni nel prompt per ridurre allucinazioni.",
  "Vector Database": "Database per la ricerca semantica tramite vettori (embedding).",
  "Agent": "Sistema AI autonomo capace di pianificare, usare tool e agire sull'ambiente.",
  "JSON Schema": "Formato strutturato per lo scambio dati, essenziale per far parlare l'AI con altri software.",
  "System 2": "Modalità di pensiero deliberativo, lento e logico (contrapposto al System 1 intuitivo).",
  "Fair Use": "Dottrina legale che permette l'uso limitato di materiale protetto senza permesso, centrale nel dibattito sull'addestramento AI.",
  "PEFT": "Parameter-Efficient Fine-Tuning. Strategia per adattare un LLM modificando solo una piccola parte dei suoi parametri.",
  "Parametri": "I 'pesi' numerici interni (neuroni) del modello che vengono aggiornati durante l'addestramento.",
  "LoRA": "Low-Rank Adaptation. Una tecnica specifica di PEFT che aggiunge piccoli moduli addestrabili al modello congelato.",
  "Seed": "Numero che inizializza il generatore di casualità. Fissare il seed garantisce risultati riproducibili.",
  "DAG": "Directed Acyclic Graph. Struttura dati usata nel Graph of Thoughts per flussi di pensiero non lineari.",
  "Zero-Shot": "Richiedere un task al modello senza fornire esempi.",
  "Few-Shot": "Fornire alcuni esempi nel prompt per guidare il modello (In-Context Learning).",
  "CoT": "Chain of Thought. Tecnica che chiede al modello di spiegare il ragionamento passo-passo."
};

export const SLIDES: SlideContent[] = [
  // INTRO
  {
    id: 'intro',
    layout: SlideLayout.HERO,
    title: "Generative AI & LLMs",
    subtitle: "Creative Director of Photography 1st edition - Prompting (Generative AI)",
    body: "Prof. Mirko Compagno\nm.compagno@itsrossellini.it",
    icon: Sparkles,
    imageSeed: 101
  },

  // MODULE 1: FOUNDATIONS (Slides 2-9)
  {
    id: 'm1-history',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Attention Is All You Need",
    subtitle: "Attention Is All You Need, Vaswani et al. (2017)",
    body: "\"I modelli dominanti di trasduzione di sequenze si basano su reti neurali complesse ricorrenti o convoluzionali che includono un codificatore e un decodificatore. I modelli con le migliori prestazioni collegano anche il codificatore e il decodificatore tramite un meccanismo di attenzione. Proponiamo una nuova semplice architettura di rete, il Transformer, basata esclusivamente sui meccanismi di attenzione, dispensando interamente da ricorrenza e convoluzioni.\"\n\n— Abstract, Google Brain Team, 2017",
    bullets: [
      "Paper rivoluzionario che ha introdotto l'architettura Transformer.",
      "Abbandona le RNN (Recurrent Neural Networks) per il 'Self-Attention'.",
      "Permette parallelizzazione massiva su GPU.",
      "Base di tutti i moderni LLM (GPT, BERT, Claude)."
    ],
    customImage: "https://upload.wikimedia.org/wikipedia/commons/3/34/Transformer%2C_full_architecture.png",
    icon: FileCode,
    imageSeed: 1025
  },
  {
    id: 'm1-definitions',
    layout: SlideLayout.GRID_CARDS,
    title: "Definizioni Chiave",
    body: "Distinguere le tipologie di IA è fondamentale.",
    cards: [
      {
        title: "Artificial Intelligence",
        description: "Il campo generale di macchine capaci di compiti intelligenti.",
        detailedText: "L'IA è l'ombrello che copre tutto, dai vecchi programmi di scacchi agli odierni LLM."
      },
      {
        title: "Machine Learning",
        description: "Sistemi che imparano dai dati senza essere esplicitamente programmati.",
        detailedText: "Invece di scrivere regole if-then, forniamo dati e l'algoritmo trova i pattern."
      },
      {
        title: "Deep Learning",
        description: "Reti neurali multistrato ispirate al cervello umano.",
        detailedText: "La tecnologia abilitante per la visione artificiale e il riconoscimento vocale moderno."
      },
      {
        title: "Generative AI",
        description: "Sistemi che creano NUOVI dati (testo, immagini) simili a quelli di training.",
        detailedText: "La vera novità: l'IA non solo classifica, ma crea."
      }
    ],
    icon: Binary,
    imageSeed: 103
  },
  {
    id: 'm1-transformer',
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "Il Transformer",
    subtitle: "La Rivoluzione",
    body: "Questa architettura ha cambiato tutto. Grazie al meccanismo di 'Self-Attention', i Transformer possono processare interi paragrafi in parallelo, capendo le relazioni tra parole distanti.",
    bullets: [
      "Parallelizzazione massiva (più veloce delle RNN)",
      "Comprensione del contesto a lungo raggio",
      "Base di GPT, BERT, Claude, Llama"
    ],
    icon: Cpu,
    imageSeed: 104
  },
  {
    id: 'm1-training',
    layout: SlideLayout.CENTERED_TEXT,
    title: "Come impara un LLM?",
    subtitle: "Il Pipeline di Addestramento",
    body: "1. Pre-Training (Impara a predire la prossima parola su TB di testo) -> 2. Fine-Tuning (Specializzazione su task) -> 3. RLHF (Allineamento con feedback umano per sicurezza).",
    icon: Database,
    imageSeed: 105
  },
  {
    id: 'm1-tokens',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "I Token",
    subtitle: "Il linguaggio delle macchine",
    body: "Gli LLM non leggono parole, leggono Token. Un token può essere una parola, parte di una parola o anche uno spazio. La 'Context Window' è il numero massimo di token che il modello può tenere a mente.",
    bullets: [
      "1000 Token ≈ 750 Parole",
      "La finestra di contesto include Input + Output",
      "Modelli moderni: 128k - 1M token"
    ],
    icon: Type,
    imageSeed: 106
  },
  {
    id: 'm1-embeddings',
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "Embedding & Spazio Semantico",
    subtitle: "La matematica del significato",
    body: "Come fa l'IA a sapere che 'Re' e 'Regina' sono collegati? Trasforma le parole in vettori numerici (Embedding). Nello 'Spazio Semantico', parole con significati simili sono vicine geometricamente.",
    bullets: [
      "Vettori multidimensionali (es. 1536 dimensioni)",
      "Permette l'algebra concettuale (Re - Uomo + Donna = Regina)",
      "Base per la ricerca semantica"
    ],
    icon: Network,
    imageSeed: 107
  },

  // MODULE 2: MECHANICS (Slides 10-18)
  {
    id: 'm2-intro',
    layout: SlideLayout.HERO,
    title: "La Meccanica degli LLM",
    subtitle: "Dentro la Scatola Nera",
    body: "Esploriamo come i parametri, la temperatura e il fine-tuning influenzano l'output.",
    icon: Settings,
    customImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1920&auto=format&fit=crop",
    imageSeed: 201
  },
  {
    id: 'm2-next-token',
    layout: SlideLayout.CENTERED_TEXT,
    title: "Predizione Statistica",
    subtitle: "Next Token Prediction",
    body: "Al suo livello base, un LLM è un completatore di testo ultra-avanzato. Calcola la probabilità di ogni possibile token successivo basandosi sul contesto precedente. Non 'pensa', calcola probabilità.",
    icon: ChartBar,
    imageSeed: 202
  },
  {
    id: 'm2-temperature',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Parametro: Temperatura",
    subtitle: "Creatività vs Determinismo",
    body: "La temperatura controlla quanto il modello 'rischia' nella scelta del prossimo token. Bassa temperatura = sceglie sempre il token più probabile. Alta temperatura = pesca anche token meno probabili.",
    bullets: [
      "Temp 0.2: Codice, Fatti, Logica",
      "Temp 0.7: Chat standard",
      "Temp 1.0+: Brainstorming creativo, Poesia"
    ],
    icon: Sliders,
    customImage: "https://preview.redd.it/chatgpt-explains-temperature-param-v0-a2cvgveegfma1.png?format=png&auto=webp&s=a765445e0068e7f673c8119b16f63b34af1547de",
    imageSeed: 203
  },
  {
    id: 'm2-finetuning',
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "Fine-Tuning & PEFT",
    subtitle: "Specializzare il Modello",
    body: "Il Pre-training insegna la lingua, il Fine-Tuning insegna il lavoro. Modificare tutti i miliardi di parametri (i 'pesi' neuronali) è costoso. PEFT (Parameter-Efficient Fine-Tuning) è la strategia per modificarne solo una piccola parte.",
    bullets: [
      "Parametri: I valori numerici interni che costituiscono la 'conoscenza' del modello.",
      "Full Fine-Tuning: Aggiorna tutto (Costoso)",
      "PEFT: Aggiorna < 1% dei parametri (Efficiente)",
      "LoRA: La tecnica PEFT più diffusa"
    ],
    icon: GitBranch,
    imageSeed: 204
  },
  {
    id: 'm2-hallucinations',
    layout: SlideLayout.GRID_CARDS,
    title: "Le Allucinazioni",
    body: "Perché l'IA mente?",
    cards: [
      {
        title: "Natura Probabilistica",
        description: "L'LLM cerca di completare il pattern in modo plausibile, non veritiero.",
        detailedText: "Se non sa la risposta, inventa quella che suona meglio statisticamente."
      },
      {
        title: "Dati di Training",
        description: "Bias o errori nei dati originali vengono amplificati.",
        detailedText: "Garbage In, Garbage Out."
      },
      {
        title: "Compressione",
        description: "L'LLM è una compressione lossy di internet.",
        detailedText: "I dettagli fini si perdono, restano i concetti generali."
      }
    ],
    icon: AlertTriangle,
    imageSeed: 205
  },
  {
    id: 'm2-quiz-temp',
    layout: SlideLayout.QUIZ,
    title: "Quiz: Temperatura",
    subtitle: "Mettiti alla prova come DoP",
    body: "Rispondi alla seguente domanda per verificare la tua comprensione.",
    quiz: [
      {
        scenario: "Sei il DoP di un video musicale surreale. Vuoi generare concept visivi molto vari e onirici per lo storyboard, accettando qualche incoerenza fisica per favorire l'originalità. Che valore di Temperatura imposti nel tuo generatore di prompt?",
        options: [
          "0.2 (Bassa - Precisa)",
          "0.7 (Standard)",
          "1.2 (Molto Alta - Creativa)",
          "0.0 (Deterministica)"
        ],
        correctIndex: 2,
        explanation: "Esatto! Una temperatura alta (1.0 - 1.2) spinge il modello a scegliere token meno probabili, aumentando la varianza creativa e l'imprevedibilità, ideale per concept onirici o surreali."
      }
    ],
    icon: HelpCircle,
    imageSeed: 206
  },
  {
    id: 'm2-context',
    layout: SlideLayout.CENTERED_TEXT,
    title: "Context Window",
    subtitle: "La Memoria di Lavoro",
    body: "La 'finestra di contesto' è quanto testo il modello può 'vedere' in una volta sola. È limitata. Se la conversazione supera il limite, il modello dimentica l'inizio. Modelli moderni (Gemini 1.5) arrivano a milioni di token.",
    icon: Box,
    imageSeed: 207
  },

  // MODULE 3: MULTIMODALITY (Slides 19-24)
  {
    id: 'm3-intro',
    layout: SlideLayout.HERO,
    title: "Multimodalità",
    subtitle: "Oltre il Testo",
    body: "Il mondo non è fatto solo di parole. L'IA generativa ora vede, ascolta e dipinge.",
    icon: Eye,
    imageSeed: 301
  },
  {
    id: 'm3-diffusion',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Diffusion Models",
    subtitle: "Dalla Nebbia all'Immagine",
    body: "A differenza degli LLM (che predicono il prossimo token), i generatori di immagini usano la 'Diffusione'. Partono da rumore statico puro (nebbia di pixel) e rimuovono il rumore passo dopo passo guidati dal prompt, fino a rivelare l'immagine.",
    bullets: [
      "Forward Process: Aggiungere rumore all'immagine",
      "Reverse Process: Rimuovere rumore per creare l'immagine",
      "Guidance Scale: Quanto il modello deve obbedire al prompt"
    ],
    icon: Wand2,
    imageSeed: 302
  },
  {
    id: 'm3-clip',
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "CLIP: L'Occhio dell'IA",
    subtitle: "Contrastive Learning",
    body: "CLIP (Contrastive Language-Image Pre-training) di OpenAI è la tecnologia che permette all'IA di 'vedere'. È addestrato per capire se una frase e un'immagine corrispondono, portandole nello stesso 'Spazio Semantico'. Senza CLIP, Stable Diffusion non saprebbe cos'è un 'gatto'.",
    bullets: [
      "Collega descrizioni testuali a concetti visivi",
      "Permette la ricerca di immagini tramite testo",
      "Fondamentale per Stable Diffusion e DALL-E"
    ],
    icon: ScanEye,
    imageSeed: 303
  },
  {
    id: 'm3-latent',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Latent Space",
    subtitle: "L'Immaginazione Matematica",
    body: "I modelli non lavorano sui pixel (troppo pesanti), ma in uno 'Spazio Latente' compresso. Qui, manipolano concetti astratti (aggiungere 'occhiali', cambiare 'stile') prima di decodificare il risultato in un'immagine visibile.",
    icon: Layers,
    imageSeed: 3042
  },
  {
    id: 'm3-video',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Video Generation",
    subtitle: "Il movimento coerente",
    body: "Generare video è esponenzialmente più difficile. Non basta fare belle immagini, devono essere coerenti nel tempo (Temporal Consistency). Modelli come Sora o Veo simulano la fisica del mondo reale per mantenere la continuità degli oggetti.",
    bullets: [
      "Coerenza Temporale: Gli oggetti non devono 'flickerare'",
      "Fisica Intuitiva: Gravità, collisioni, luce",
      "3D Awareness: Capire la profondità della scena"
    ],
    icon: Video,
    imageSeed: 305
  },
  {
    id: 'm3-audio',
    layout: SlideLayout.GRID_CARDS,
    title: "Audio & Voce",
    body: "TTS e Music Generation",
    cards: [
      {
        title: "TTS (Text-to-Speech)",
        description: "Sintesi vocale indistinguibile dall'umano (ElevenLabs, OpenAI Voice).",
        detailedText: "Cattura intonazione, respiro e pause emotive."
      },
      {
        title: "MusicGen",
        description: "Generazione di brani musicali da prompt testuali.",
        detailedText: "Capisce generi, BPM, strumenti e mood."
      },
      {
        title: "Voice Cloning",
        description: "Replicare una voce con pochi secondi di audio (Zero-Shot).",
        detailedText: "Potente ma rischioso eticamente (Deepfake)."
      }
    ],
    icon: Mic,
    imageSeed: 306
  },
  {
    id: 'm3-controlnet',
    layout: SlideLayout.GRID_CARDS,
    title: "Controllo Avanzato",
    body: "ControlNet & IP-Adapter",
    cards: [
      {
        title: "ControlNet",
        description: "Struttura.",
        detailedText: "Una rete neurale 'plug-in' che permette di guidare la generazione usando input strutturali come bordi (Canny), profondità (Depth Map) o pose umane (OpenPose). Fondamentale per il controllo preciso della composizione."
      },
      {
        title: "IP-Adapter",
        description: "Stile e Soggetto.",
        detailedText: "Image Prompt Adapter. Permette di usare un'immagine come prompt invece del testo. Usato per copiare lo stile di un artista o mantenere la coerenza del volto di un personaggio."
      }
    ],
    icon: Sliders,
    imageSeed: 307
  },

  // MODULE 4: ARCHITECTURES (Slides 25-33)
  {
    id: 'm4-intro',
    layout: SlideLayout.HERO,
    title: "Architetture Avanzate",
    subtitle: "RAG, Agenti e Reasoning",
    body: "Quando il prompt non basta più. Come costruiamo sistemi complessi e affidabili.",
    icon: Network,
    imageSeed: 401
  },
  {
    id: 'm4-agents',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Agenti Autonomi",
    subtitle: "Dalla Chat all'Azione",
    body: "Un LLM è un cervello in una scatola. Un 'Agente' è un LLM dotato di mani (Tools). Può pianificare, navigare sul web, eseguire codice e usare software. Il ciclo è: Thought (Pensiero) -> Action (Azione) -> Observation (Osservazione del risultato).",
    bullets: [
      "Autonomia: Esegue task multi-step senza guida umana",
      "Tool Use: Usa API esterne (Meteo, Borsa, Email)",
      "Loop Cognitivo: Valuta se l'azione ha avuto successo"
    ],
    icon: Bot,
    imageSeed: 402
  },
  {
    id: 'm4-rag',
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "RAG: Retrieval Augmented Generation",
    subtitle: "L'esame a libro aperto",
    body: "Gli LLM non sanno tutto (hanno un cut-off date). Il RAG permette di collegarli ai TUOI dati (PDF, Email, Database). Prima cerca le informazioni rilevanti nel database, poi le invia all'LLM per generare la risposta.",
    bullets: [
      "Riduce le allucinazioni",
      "Dati sempre aggiornati senza ri-addestrare",
      "Privacy: I dati restano nel tuo database"
    ],
    icon: Database,
    imageSeed: 403
  },
  {
    id: 'm4-vector-db',
    layout: SlideLayout.CENTERED_TEXT,
    title: "Vector Database",
    subtitle: "Il motore del RAG",
    body: "Per fare RAG, dobbiamo cercare per 'significato', non per parole chiave. I Vector DB salvano gli 'Embedding' (vettori) dei documenti. Cercare nello 'Spazio Semantico' (una mappa multidimensionale di significati) significa trovare concetti vicini matematicamente.",
    icon: Search,
    imageSeed: 404
  },
  {
    id: 'm4-tools-observation',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Agente: Osservazione",
    subtitle: "Leggere il mondo",
    body: "Quando un agente esegue un'azione (es. chiama API Meteo), riceve un output grezzo (JSON). La fase di 'Observation' è critica: l'LLM deve leggere questo risultato per capire se ha avuto successo o deve riprovare. È il feedback loop che rende l'agente intelligente.",
    bullets: [
      "Parsing di JSON complessi",
      "Error Handling (se l'API fallisce, riprova)",
      "Decision Making basato sui dati ricevuti"
    ],
    icon: Eye,
    imageSeed: 405
  },
  {
    id: 'm4-json',
    layout: SlideLayout.CENTERED_TEXT,
    title: "Output Strutturati (JSON)",
    subtitle: "L'Esperanto dell'IA",
    body: "Per integrare un'IA in un software, non può rispondere con 'Certo, ecco i dati!'. Deve rispondere in JSON rigoroso. L'output strutturato garantisce che la risposta dell'IA possa essere letta ed eseguita da codice tradizionale (Python/JS).",
    icon: Code,
    imageSeed: 406
  },
  {
    id: 'm4-system2',
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "Reasoning Models (System 2)",
    subtitle: "Pensare prima di parlare",
    body: "Modelli come OpenAI o1 introducono il 'System 2 Thinking' (Kahneman). Invece di rispondere istantaneamente (System 1 - veloce/intuitivo), generano una lunga catena di pensiero (Chain of Thought) nascosta per verificare la logica, correggere errori e pianificare prima di dare l'output finale.",
    bullets: [
      "System 1: Veloce, Intuitivo, Propenso all'errore",
      "System 2: Lento, Deliberativo, Logico",
      "Ideale per Matematica, Coding e Logica complessa"
    ],
    icon: Brain,
    imageSeed: 407
  },
  {
    id: 'm4-ex-agent',
    layout: SlideLayout.EXERCISE,
    title: "Esercizio: Progettare un Agente",
    body: "Devi progettare un Agente AI per un DoP che automatizzi la scelta delle luci. Definisci:\n1. Quali Tool deve avere a disposizione?\n2. Qual è il suo System Instruction (Ruolo)?",
    solution: "RUOLO: Agente Esperto di Illuminotecnica Cinematografica.\n\nTOOLS:\n1. 'Get_Script_Scene(scene_id)': Per leggere l'atmosfera e l'orario dalla sceneggiatura.\n2. 'Calculate_Lighting_Ratios(mood)': Per ottenere i rapporti di contrasto ideali.\n3. 'DMX_Controller(light_id, intensity, color)': Per impostare fisicamente le luci sul set.\n\nWORKFLOW: Leggi Scena -> Decidi Mood -> Calcola Ratio -> Imposta Luci -> Chiedi conferma al DoP.",
    icon: Bot,
    imageSeed: 412
  },
  {
    id: 'm4-future-arch',
    layout: SlideLayout.GRID_CARDS,
    title: "Frontiere Architetturali",
    body: "Cosa ci aspetta?",
    cards: [
      {
        title: "MoE (Mixture of Experts)",
        description: "Modelli composti da tante reti specializzate che si attivano solo quando serve.",
        detailedText: "Più efficienti e scalabili dei modelli monolitici (es. Mixtral, GPT-4)."
      },
      {
        title: "Long Context",
        description: "Finestre di contesto infinite (10M+ token).",
        detailedText: "La fine del RAG? Forse basterà caricare interi libri in memoria."
      },
      {
        title: "World Models",
        description: "IA che simula internamente le leggi fisiche del mondo.",
        detailedText: "Il prossimo passo per video realistici e robotica."
      }
    ],
    icon: Rocket,
    imageSeed: 413
  },

  // MODULE 5: FUTURE & ETHICS (Slides 34-40)
  {
    id: 'm5-ethics',
    layout: SlideLayout.HERO,
    title: "Etica e Futuro",
    subtitle: "Grandi Poteri, Grandi Responsabilità",
    body: "L'impatto dell'IA sulla società, sul lavoro e sull'ambiente.",
    icon: Scale,
    imageSeed: 501
  },
  {
    id: 'm5-copyright',
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "Copyright & Fair Use",
    subtitle: "Di chi è l'arte?",
    body: "Il 'Fair Use' è una dottrina legale (USA) che permette l'uso limitato di materiale protetto senza permesso se l'uso è 'trasformativo'. Le compagnie AI sostengono che l'addestramento è trasformativo (estrae pattern, non copia opere). Se l'IA crea qualcosa di nuovo che non compete direttamente con l'originale, potrebbe essere legale.",
    bullets: [
      "Opt-out: Artisti che chiedono di rimuovere le loro opere",
      "Dataset Licenziati: Adobe Firefly usa solo immagini stock legali",
      "Stile vs Opera: Lo stile non è copyrightabile, l'opera specifica sì"
    ],
    icon: Scale,
    imageSeed: 502
  },
  {
    id: 'm5-energy',
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    title: "Il Costo Energetico",
    subtitle: "Watt vs Neuroni",
    body: "Il cervello umano consuma circa 20 Watt (come una lampadina). Un'IA può consumare kilowatt per una singola sessione. I Data Center AI sono enormi capannoni pieni di GPU che consumano l'energia di intere città e richiedono milioni di litri d'acqua per il raffreddamento. È sostenibile?",
    bullets: [
      "Training: Migliaia di GPU per mesi (CO2 enorme)",
      "Inference: Costo continuo per ogni domanda (1 query ≈ 10x Google Search)",
      "Data Center: Espansione globale delle infrastrutture energetiche"
    ],
    icon: Zap,
    imageSeed: 503
  },
  {
    id: 'm5-bias',
    layout: SlideLayout.CENTERED_TEXT,
    title: "Bias e Sicurezza",
    subtitle: "Lo Specchio della Società",
    body: "L'IA impara da Internet, e Internet è pieno di pregiudizi. Senza filtri (RLHF), i modelli replicano stereotipi di genere, razza e cultura. La 'Safety' non è censura, è garanzia di affidabilità e equità in contesti aziendali.",
    icon: Lock,
    imageSeed: 504
  },
  {
    id: 'm5-work',
    layout: SlideLayout.GRID_CARDS,
    title: "Il Futuro del Lavoro",
    body: "Sostituzione o Potenziamento?",
    cards: [
      {
        title: "Automazione Cognitiva",
        description: "Task ripetitivi e di base verranno automatizzati.",
        detailedText: "Data entry, traduzione base, riassunti."
      },
      {
        title: "Human in the Loop",
        description: "L'umano diventa supervisore e curatore.",
        detailedText: "L'IA genera bozze, l'esperto raffina e valida."
      },
      {
        title: "Nuove Skill",
        description: "Prompt Engineering, AI Orchestration, Data Curation.",
        detailedText: "Capacità di guidare le macchine > Capacità di eseguire manualmente."
      }
    ],
    icon: Users,
    imageSeed: 505
  },
  {
    id: 'm5-agi',
    layout: SlideLayout.CENTERED_TEXT,
    title: "Verso l'AGI",
    subtitle: "Artificial General Intelligence",
    body: "L'obiettivo finale: un'IA capace di imparare ed eseguire QUALSIASI compito intellettuale umano. Siamo vicini? Alcuni dicono anni, altri decenni. I Reasoning Models sono un passo in quella direzione.",
    icon: Brain,
    imageSeed: 506
  },
  {
    id: 'm5-quiz-ethics',
    layout: SlideLayout.QUIZ,
    title: "Scenario Etico",
    subtitle: "Decision Making",
    body: "Valuta la situazione etica proposta.",
    quiz: [
      {
        scenario: "Stai addestrando un modello LoRA sullo stile di un famoso regista vivente per un progetto commerciale senza il suo permesso. Eticamente e legalmente, qual è la posizione più sicura?",
        options: [
          "È Fair Use, procedi pure.",
          "È legale se non usi il suo nome nel prompt.",
          "È rischioso. Meglio usare opere di pubblico dominio o chiedere licenza.",
          "Non importa, l'IA è un black box."
        ],
        correctIndex: 2,
        explanation: "Corretto. L'uso commerciale di stili fortemente associati a un autore vivente, specialmente tramite fine-tuning specifico (LoRA), è una zona grigia ad alto rischio legale ed etico."
      }
    ],
    icon: HelpCircle,
    imageSeed: 507
  },
  {
    id: 'end',
    layout: SlideLayout.CONCLUSION,
    title: "Fine del Corso",
    subtitle: "Il viaggio è appena iniziato",
    body: "Hai acquisito le basi, la meccanica e la visione futura della Generative AI. Ora sta a te diventare un 'Pilota Consapevole' e non un semplice passeggero.",
    icon: Sparkles,
    imageSeed: 508
  }
];