/**
 * GlobalNav — The persistent ultra-thin black nav bar pinned to top.
 * Design.md: surface-black #000, height 44px, nav-link 12px/400.
 */
export default function GlobalNav() {
  return (
    <nav
      id="global-nav"
      className="fixed top-0 left-0 right-0 z-50 h-[44px] bg-surface-black flex items-center justify-between px-6"
    >
      {/* Left: Brand Logo */}
      <div className="flex items-center gap-5">
        <a href="/" className="flex items-center gap-2 group">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white opacity-90 group-hover:opacity-100 transition-opacity"
          >
            <path
              d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-white text-nav font-body opacity-90 group-hover:opacity-100 transition-opacity">
            MeetingAI
          </span>
        </a>
      </div>

      {/* Center: Nav Links (hidden on small screens) */}
      <div className="hidden md:flex items-center gap-5">
        <a href="#" className="text-white/80 text-nav font-body hover:text-white transition-colors">
          Summarize
        </a>
        <a href="#" className="text-white/80 text-nav font-body hover:text-white transition-colors">
          Insights
        </a>
        <a href="#" className="text-white/80 text-nav font-body hover:text-white transition-colors">
          Chat
        </a>
      </div>

      {/* Right: Utility */}
      <div className="flex items-center gap-3">
        <button className="text-white/70 hover:text-white transition-colors" aria-label="Settings">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
