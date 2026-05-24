// components/QuoteCard.jsx — Hero quote display card
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiRefreshCw,
  FiCopy,
  FiTwitter,
  FiCheck,
  FiZap,
} from "react-icons/fi";
import { copyToClipboard, buildTweetUrl } from "../utils/helpers";

// ── Skeleton loader for the quote card ───────────────────────────────────────
const QuoteCardSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-4 bg-ink-700 rounded w-1/6 mb-8" />
    <div className="space-y-3 mb-6">
      <div className="h-6 bg-ink-700 rounded w-full" />
      <div className="h-6 bg-ink-700 rounded w-5/6" />
      <div className="h-6 bg-ink-700 rounded w-4/6" />
    </div>
    <div className="h-4 bg-ink-700 rounded w-1/3" />
  </div>
);

// ── Main QuoteCard component ──────────────────────────────────────────────────
const QuoteCard = ({ quote, loading, error, onGenerate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!quote) return;
    const text = `"${quote.text}" — ${quote.author}`;
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      toast.success("Copied to clipboard!", {
        icon: "📋",
        style: { background: "#2d2d4a", color: "#d9d9e0", border: "1px solid #404060" },
      });
      setTimeout(() => setCopied(false), 2500);
    } else {
      toast.error("Copy failed — try manually selecting the text.");
    }
  };

  const handleTweet = () => {
    if (!quote) return;
    window.open(buildTweetUrl(quote.text, quote.author), "_blank", "noopener");
  };

  return (
    <div className="relative group">
      {/* Glowing background blob */}
      <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 via-purple-500/10 to-jade-500/20 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative bg-ink-800/90 backdrop-blur-sm border border-ink-600/50 rounded-2xl p-8 md:p-10 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gold-400 animate-pulse-slow" />
            <span className="font-mono text-xs text-ink-300 tracking-widest uppercase">
              Quote of the Moment
            </span>
          </div>
          {quote && (
            <span className="font-mono text-xs text-ink-500">
              #{quote._id?.slice(-6)}
            </span>
          )}
        </div>

        {/* Quote content */}
        <div className="min-h-[140px] flex flex-col justify-center">
          {loading ? (
            <QuoteCardSkeleton />
          ) : error ? (
            <div className="text-center py-6">
              <div className="text-4xl mb-3">⚡</div>
              <p className="text-rose-400 font-body text-sm">{error}</p>
              <p className="text-ink-400 text-xs mt-1">Check your connection and try again</p>
            </div>
          ) : quote ? (
            <div className="animate-slide-up">
              {/* Opening quote mark */}
              <div className="font-display text-7xl text-gold-500/30 leading-none -mb-4 select-none">
                &ldquo;
              </div>
              <blockquote className="font-display text-xl md:text-2xl text-ink-100 leading-relaxed italic mb-6">
                {quote.text}
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-gold-500/60" />
                <cite className="font-body font-medium text-gold-400 not-italic text-sm tracking-wide">
                  {quote.author}
                </cite>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-5xl mb-4 animate-float">📜</div>
              <p className="font-display text-xl text-ink-300 italic">
                Your vault awaits wisdom…
              </p>
              <p className="font-body text-sm text-ink-500 mt-2">
                Click generate to fetch your first quote
              </p>
            </div>
          )}
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-ink-700/60">
          {/* Generate button */}
          <button
            onClick={onGenerate}
            disabled={loading}
            className="
              flex items-center gap-2 px-6 py-3 rounded-xl font-body font-medium text-sm
              bg-gradient-to-r from-gold-500 to-gold-600 text-ink-950
              hover:from-gold-400 hover:to-gold-500
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-200
              shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40
              active:scale-95
            "
          >
            {loading ? (
              <>
                <FiRefreshCw className="animate-spin" size={15} />
                <span>Generating…</span>
              </>
            ) : (
              <>
                <FiZap size={15} />
                <span>Generate Quote</span>
              </>
            )}
          </button>

          {/* Copy + Tweet */}
          {quote && !loading && (
            <div className="flex items-center gap-2 animate-fade-in">
              <button
                onClick={handleCopy}
                title="Copy quote"
                className="
                  p-2.5 rounded-lg border border-ink-600 text-ink-400
                  hover:border-jade-500/60 hover:text-jade-400
                  transition-all duration-200 active:scale-90
                "
              >
                {copied ? <FiCheck size={16} className="text-jade-400" /> : <FiCopy size={16} />}
              </button>
              <button
                onClick={handleTweet}
                title="Share on X / Twitter"
                className="
                  p-2.5 rounded-lg border border-ink-600 text-ink-400
                  hover:border-blue-400/60 hover:text-blue-400
                  transition-all duration-200 active:scale-90
                "
              >
                <FiTwitter size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuoteCard;
