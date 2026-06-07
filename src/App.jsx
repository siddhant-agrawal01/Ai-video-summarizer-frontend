import { useState } from 'react';
import GlobalNav from './components/GlobalNav';
import LandingPage from './components/LandingPage';
import MarkdownContent from './components/MarkdownContent';
import { processVideo } from './api';

export default function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (data) => {
    setIsProcessing(true);
    setError(null);
    setResult(null);

    try {
      const response = await processVideo(data);
      setResult(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas">
      <GlobalNav />

      <main className="pt-[44px]">
        {!result && (
          <LandingPage onSubmit={handleSubmit} isProcessing={isProcessing} />
        )}

        {error && (
          <div className="tile-parchment py-8 px-6">
            <div className="max-w-[600px] mx-auto bg-canvas border border-red-200 rounded-apple-lg p-6">
              <p className="text-body-strong text-red-600 font-body mb-2">Something went wrong</p>
              <p className="text-caption text-ink-muted-80 font-body">{error}</p>
              <button
                onClick={() => { setError(null); setResult(null); }}
                className="btn-secondary mt-4 text-caption"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {result && (
          <section className="bg-parchment min-h-screen px-6 py-16">
            <div className="max-w-[800px] mx-auto">
              {/* Title */}
              <div className="text-center mb-12 animate-fade-up">
                <p className="text-caption text-ink-muted-48 font-body uppercase tracking-widest mb-3">
                  Meeting Report
                </p>
                <h2 className="font-display text-[44px] font-semibold leading-[1.15] text-ink">
                  {result.title}
                </h2>
              </div>

              {/* Summary */}
              <div className="card-utility mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-2 mb-5 pb-4 border-b border-divider-soft">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <h3 className="font-display text-[22px] font-semibold text-ink">Summary</h3>
                </div>
                <MarkdownContent content={result.summary} />
              </div>

              {/* Action Items */}
              <div className="card-utility mb-6 animate-fade-up" style={{ animationDelay: '0.15s' }}>
                <div className="flex items-center gap-2 mb-5 pb-4 border-b border-divider-soft">
                  <div className="w-2 h-2 rounded-full bg-[#34c759]" />
                  <h3 className="font-display text-[22px] font-semibold text-ink">Action Items</h3>
                </div>
                <MarkdownContent content={result.action_items} />
              </div>

              {/* Key Decisions */}
              <div className="card-utility mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-2 mb-5 pb-4 border-b border-divider-soft">
                  <div className="w-2 h-2 rounded-full bg-[#ff9500]" />
                  <h3 className="font-display text-[22px] font-semibold text-ink">Key Decisions</h3>
                </div>
                <MarkdownContent content={result.key_decisions} />
              </div>

              {/* Open Questions */}
              <div className="card-utility mb-6 animate-fade-up" style={{ animationDelay: '0.25s' }}>
                <div className="flex items-center gap-2 mb-5 pb-4 border-b border-divider-soft">
                  <div className="w-2 h-2 rounded-full bg-[#af52de]" />
                  <h3 className="font-display text-[22px] font-semibold text-ink">Open Questions</h3>
                </div>
                <MarkdownContent content={result.open_questions} />
              </div>

              {/* Full Transcript */}
              <div className="card-utility mb-6 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center gap-2 mb-5 pb-4 border-b border-divider-soft">
                  <div className="w-2 h-2 rounded-full bg-ink-muted-48" />
                  <h3 className="font-display text-[22px] font-semibold text-ink">Full Transcript</h3>
                </div>
                <div className="max-h-[400px] overflow-y-auto scrollbar-thin pr-2">
                  <p className="font-body text-[16px] leading-[1.7] text-ink-muted-80">
                    {result.transcript}
                  </p>
                </div>
              </div>

              {/* Back */}
              <div className="text-center mt-10">
                <button
                  onClick={() => setResult(null)}
                  className="btn-secondary text-caption"
                >
                  Process Another Video
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
