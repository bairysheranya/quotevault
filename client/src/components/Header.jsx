// components/Header.jsx — App hero header
const Header = ({ quoteCount }) => (
  <header className="text-center py-16 md:py-24 relative">
    {/* Decorative top line */}
    <div className="flex items-center justify-center gap-4 mb-8">
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500/60" />
      <div className="font-mono text-xs text-gold-500 tracking-[0.3em] uppercase">
        Est. {new Date().getFullYear()}
      </div>
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500/60" />
    </div>

    {/* Logo mark */}
    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 shadow-xl shadow-gold-500/30 mb-6 animate-float">
      <span className="text-2xl select-none">📜</span>
    </div>

    {/* Title */}
    <h1 className="font-display text-5xl md:text-7xl font-bold text-ink-50 mb-4 tracking-tight">
      Quote<span className="text-gold-400">Vault</span>
    </h1>

    {/* Tagline */}
    <p className="font-body text-ink-400 text-base md:text-lg max-w-md mx-auto leading-relaxed">
      Collect wisdom, rediscover inspiration.
      <br />
      <span className="text-ink-500 text-sm">Every quote saved, nothing forgotten.</span>
    </p>

    {/* Stats pill */}
    {quoteCount > 0 && (
      <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-ink-800/60 border border-ink-700/50 rounded-full animate-fade-in">
        <div className="w-1.5 h-1.5 rounded-full bg-jade-400 animate-pulse" />
        <span className="font-mono text-xs text-ink-300">
          {quoteCount} quote{quoteCount !== 1 ? "s" : ""} in vault
        </span>
      </div>
    )}
  </header>
);

export default Header;
