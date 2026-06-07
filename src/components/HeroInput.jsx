import { useState, useRef } from 'react';

/**
 * HeroInput — The landing hero tile where users submit a video source.
 * Design.md: tile-light, hero-display 56px, lead 28px, btn-primary pill.
 */
export default function HeroInput({ onSubmit, isProcessing, compact = false }) {
  const [source, setSource] = useState('');
  const [language, setLanguage] = useState('english');
  const [inputMode, setInputMode] = useState('url'); // 'url' | 'file'
  const [fileName, setFileName] = useState('');
  const fileRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      setSource(file.name);
    }
  };

  const handleSubmit = () => {
    if (!source.trim() && inputMode === 'url') return;
    if (inputMode === 'file' && !fileRef.current?.files[0]) return;

    onSubmit({
      source: inputMode === 'url' ? source.trim() : fileRef.current.files[0],
      language,
      inputMode,
    });
  };

  return (
    <section
      id="hero-input"
      className={compact ? "w-full max-w-[600px] mx-auto py-4" : "tile-light min-h-[calc(100vh-44px)] flex flex-col items-center justify-center px-6"}
    >
      {/* Headline */}
      {!compact && (
        <div className="animate-fade-up max-w-[680px] text-center mb-12">
          <h1 className="font-display text-hero text-ink mb-4">
            Meeting AI
          </h1>
          <p className="font-display text-lead text-ink-muted-80">
            Drop a video. Get the summary, action items, decisions, and a chatbot — instantly.
          </p>
        </div>
      )}

      {/* Input Card */}
      <div
        className={`w-full bg-parchment rounded-apple-lg p-8 ${!compact ? 'animate-fade-up' : ''}`}
        style={!compact ? { animationDelay: '0.15s' } : {}}
      >
        {/* Mode Switcher */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setInputMode('url')}
            className={`text-caption font-body px-4 py-2 rounded-apple-pill transition-all duration-200 ${
              inputMode === 'url'
                ? 'bg-ink text-white'
                : 'bg-transparent text-ink-muted-48 hover:text-ink'
            }`}
          >
            YouTube URL
          </button>
          <button
            onClick={() => setInputMode('file')}
            className={`text-caption font-body px-4 py-2 rounded-apple-pill transition-all duration-200 ${
              inputMode === 'file'
                ? 'bg-ink text-white'
                : 'bg-transparent text-ink-muted-48 hover:text-ink'
            }`}
          >
            Upload File
          </button>
        </div>

        {/* URL Input */}
        {inputMode === 'url' && (
          <div className="mb-6">
            <input
              id="url-input"
              type="url"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="Paste a YouTube URL here..."
              disabled={isProcessing}
              className="w-full bg-canvas text-ink font-body text-body
                         rounded-apple-pill px-5 py-3 h-[44px]
                         border border-hairline
                         placeholder:text-ink-muted-48
                         focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary
                         transition-colors duration-200
                         disabled:opacity-50"
            />
          </div>
        )}

        {/* File Upload */}
        {inputMode === 'file' && (
          <div className="mb-6">
            <input
              ref={fileRef}
              type="file"
              accept=".mp4,.mp3,.wav,.webm,.m4a,.ogg,.flac"
              onChange={handleFileChange}
              disabled={isProcessing}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="flex items-center justify-center gap-3 w-full h-[100px]
                         bg-canvas border-2 border-dashed border-hairline rounded-apple-lg
                         cursor-pointer hover:border-primary/40 transition-colors duration-200"
            >
              {fileName ? (
                <div className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0066cc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span className="text-body text-ink font-body">{fileName}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7a7a7a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span className="text-caption text-ink-muted-48 font-body">
                    Drop audio or video file here
                  </span>
                </div>
              )}
            </label>
          </div>
        )}

        {/* Language Selector */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-caption text-ink-muted-80 font-body">Language:</span>
          <div className="flex gap-2">
            {['english', 'hinglish'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                disabled={isProcessing}
                className={`text-caption font-body px-4 py-[6px] rounded-apple-pill border transition-all duration-200 ${
                  language === lang
                    ? 'bg-primary text-white border-primary'
                    : 'bg-canvas text-ink border-hairline hover:border-primary/40'
                } disabled:opacity-50`}
              >
                {lang.charAt(0).toUpperCase() + lang.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          id="process-btn"
          onClick={handleSubmit}
          disabled={isProcessing || (!source.trim() && inputMode === 'url') || (inputMode === 'file' && !fileName)}
          className="btn-primary w-full h-[44px] text-body-strong
                     disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing…
            </span>
          ) : (
            'Process Video'
          )}
        </button>
      </div>

      {/* Hint */}
      <p
        className={`mt-6 text-fine text-ink-muted-48 font-body max-w-[400px] text-center ${!compact ? 'animate-fade-up' : ''}`}
        style={!compact ? { animationDelay: '0.3s' } : {}}
      >
        Supports YouTube links and local audio/video files.
        Processing may take 2–5 minutes depending on length.
      </p>
    </section>
  );
}
