import HeroInput from './HeroInput';

export default function LandingPage({ onSubmit, isProcessing }) {
  return (
    <div className="w-full bg-canvas overflow-x-hidden selection:bg-primary/10 selection:text-ink">
      
      {/* ── 1. HERO SECTION ── */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-16 px-6 text-center bg-canvas">
        <div className="max-w-[900px] mx-auto">
          {/* Calligraphy / Script Accent */}
          <span className="font-script text-primary text-[48px] md:text-[72px] lowercase leading-none block mb-2 select-none">
            the art of listening
          </span>
          
          {/* Main Serif Headline */}
          <h1 className="font-serif text-[44px] md:text-[76px] font-light leading-[1.08] tracking-tight text-ink max-w-[850px] mx-auto">
            Silent synthesis for the spoken word.
          </h1>
          
          {/* Subtitle */}
          <p className="font-body text-[18px] md:text-[22px] text-ink-muted-80 font-light mt-6 max-w-[620px] mx-auto leading-[1.5] tracking-normal">
            MeetingAI translates raw spoken meetings into structured wisdom. Fully local, intelligent, and refined.
          </p>

          {/* Exhibition Object: Minimal Frame with the Artwork */}
          <div className="mt-16 max-w-[640px] mx-auto">
            <div className="bg-[#ffffff] p-6 md:p-8 rounded-none border border-hairline shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_50px_rgba(0,0,0,0.09)] transition-all duration-300">
              <img 
                src="/audio_to_structure.png" 
                alt="Sound structured to clarity artwork" 
                className="w-full h-auto select-none"
              />
            </div>
            <p className="font-serif italic text-caption text-ink-muted-48 mt-4 select-none">
              Figure 1. The transmutation of raw audio frequencies into semantic order, 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Thin elegant separator */}
      <div className="w-full flex justify-center py-6 bg-canvas">
        <div className="w-[100px] h-[1px] bg-hairline" />
      </div>

      {/* ── 2. FEATURE TILE 1: LIGHT (TRANSCRIBER) ── */}
      <section className="bg-canvas py-20 px-6 border-t border-divider-soft">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-serif italic text-primary text-[19px] md:text-[21px] block mb-3">
              01 / Transcription
            </span>
            <h2 className="font-serif text-[36px] md:text-[46px] font-semibold leading-[1.15] text-ink mb-6">
              Pristine linguistic conversion.
            </h2>
            <p className="font-body text-[16px] md:text-[18px] text-ink-muted-80 leading-[1.6] mb-4">
              A dual-engine speech-to-text pipeline designed to handle diverse environments. Whisper transcribes local English audio, while Sarvam AI maps and translates Hinglish semantics.
            </p>
            <p className="font-body text-[16px] md:text-[18px] text-ink-muted-80 leading-[1.6]">
              Large files are automatically segmented into 25-second slices to comply with API constraints and maximize Whisper accuracy, then merged back seamlessly.
            </p>
          </div>
          
          <div className="bg-parchment p-8 rounded-apple-lg border border-hairline">
            <div className="font-mono text-xs text-ink-muted-80 space-y-4">
              <div className="pb-3 border-b border-hairline/60 flex items-center justify-between">
                <span className="text-[10px] text-primary uppercase font-body font-semibold tracking-wider">stt_engine.log</span>
                <span className="w-2 h-2 rounded-full bg-[#34c759]" />
              </div>
              <div className="space-y-2 leading-relaxed">
                <p className="text-ink-muted-48">// Processing audio chunk 1/3 (10m 00s)...</p>
                <p><span className="text-primary">[Whisper]</span> "We need to finalize the product roadmap by next Thursday..."</p>
                <p className="text-ink-muted-48">// Processing audio chunk 2/3 (20m 00s)...</p>
                <p><span className="text-primary">[Sarvam]</span> "Iske baad hum marketing campaign launch karenge..."</p>
                <p className="text-primary-dark">→ Translated: "After this, we will launch the marketing campaign..."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURE TILE 2: DARK (SUMMARIZER) ── */}
      <section className="bg-tile-1 text-white py-24 px-6">
        <div className="max-w-[1000px] mx-auto text-center">
          <span className="font-serif italic text-primary-dark text-[19px] md:text-[21px] block mb-3">
            02 / Summarization
          </span>
          <h2 className="font-serif text-[36px] md:text-[52px] font-semibold leading-[1.1] mb-6 max-w-[750px] mx-auto">
            Parallel semantic distillation.
          </h2>
          <p className="font-body text-[17px] md:text-[20px] text-body-muted max-w-[700px] mx-auto leading-[1.6] mb-16">
            For meetings that stretch across hours, our recursive text splitter divides transcripts into clean 3000-character segments. The Mistral LLM summarizes each portion in parallel, synthesizing them into a single, cohesive, professional summary.
          </p>

          <div className="mt-8 max-w-[850px] mx-auto">
            <img 
              src="/dashboard_mockup.png" 
              alt="Dashboard Mockup" 
              className="w-full h-auto rounded-apple-lg shadow-[0_20px_50px_rgba(0,0,0,0.35)] border border-white/5 select-none"
            />
          </div>
        </div>
      </section>

      {/* ── 4. FEATURE TILE 3: PARCHMENT (RAG) ── */}
      <section className="bg-parchment py-20 px-6 border-b border-divider-soft">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 bg-canvas p-6 md:p-8 rounded-apple-lg border border-hairline shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-divider-soft">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="font-serif italic text-caption text-ink font-semibold">Interactive retrieval</span>
              </div>
              
              <div className="space-y-3 font-body text-caption">
                <div className="bg-parchment p-3 rounded-apple-md max-w-[85%] text-ink font-light">
                  <p className="font-semibold text-[11px] text-ink-muted-48 mb-1 uppercase tracking-wider">User</p>
                  What did Sarah promise to deliver by Friday?
                </div>
                <div className="bg-primary/5 border border-primary/10 p-3 rounded-apple-md max-w-[90%] ml-auto text-ink font-light">
                  <p className="font-semibold text-[11px] text-primary uppercase tracking-wider mb-1">MeetingAI Assistant</p>
                  Based on the transcript context, Sarah promised to send the revised Figma prototypes for the marketing landing page by Friday morning.
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <span className="font-serif italic text-primary text-[19px] md:text-[21px] block mb-3">
              03 / Retrieval-Augmented QA
            </span>
            <h2 className="font-serif text-[36px] md:text-[46px] font-semibold leading-[1.15] text-ink mb-6">
              Conversational context.
            </h2>
            <p className="font-body text-[16px] md:text-[18px] text-ink-muted-80 leading-[1.6] mb-4">
              Transcripts are instantly embedded into a local ChromaDB collection using sentence-transformers. 
            </p>
            <p className="font-body text-[16px] md:text-[18px] text-ink-muted-80 leading-[1.6]">
              Ask complex questions and receive immediate answers supported strictly by facts extracted from the meeting transcript, preventing any model hallucination.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. THE LIVE WORKSPACE CONSOLE ── */}
      <section className="bg-canvas py-24 px-6">
        <div className="max-w-[700px] mx-auto">
          <div className="text-center mb-10">
            <span className="font-script text-primary text-[42px] lowercase leading-none block mb-1 select-none">
              workspace console
            </span>
            <h2 className="font-serif text-[32px] md:text-[48px] font-light leading-tight text-ink mb-4">
              Initiate synthesis.
            </h2>
            <p className="font-body text-[15px] md:text-[17px] text-ink-muted-80 max-w-[500px] mx-auto font-light leading-relaxed">
              Feed the pipeline with a YouTube URL or import a local meeting file. The engine will run transcription, extract insights, and load the retrieval vector space.
            </p>
          </div>

          {/* Simple Form container */}
          <div className="bg-canvas border border-hairline rounded-apple-lg shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-2">
            <HeroInput 
              onSubmit={onSubmit} 
              isProcessing={isProcessing} 
              compact={true} 
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-parchment py-12 px-6 border-t border-divider-soft text-center select-none">
        <div className="max-w-[800px] mx-auto">
          <p className="font-serif italic text-caption text-ink-muted-80">
            MeetingAI — Crafted for semantic elegance. Fully open source.
          </p>
          <p className="font-body text-[11px] text-ink-muted-48 mt-2">
            All transcription, embedding, and vector query processes run locally. External translations utilize secure cloud bridges.
          </p>
        </div>
      </footer>
    </div>
  );
}
