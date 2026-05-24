// components/HistoryItem.jsx — Single quote row in history list
import { useState } from "react";
import toast from "react-hot-toast";
import { FiTrash2, FiCopy, FiTwitter, FiCheck, FiLoader } from "react-icons/fi";
import { copyToClipboard, buildTweetUrl, formatDate, stringToColor } from "../utils/helpers";

const HistoryItem = ({ quote, onDelete, isDeleting }) => {
  const [copied, setCopied] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const authorInitial = (quote.author || "?")[0].toUpperCase();
  const avatarGradient = stringToColor(quote.author || "Unknown");

  const handleCopy = async () => {
    const text = `"${quote.text}" — ${quote.author}`;
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      toast.success("Copied!", {
        icon: "📋",
        duration: 1500,
        style: { background: "#2d2d4a", color: "#d9d9e0", border: "1px solid #404060" },
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDelete = () => {
    if (!showConfirm) {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000); // Auto-cancel after 3s
      return;
    }
    onDelete(quote._id);
    setShowConfirm(false);
  };

  return (
    <div
      className={`
        group relative bg-ink-800/60 border border-ink-700/40 rounded-xl p-5
        hover:border-ink-600/70 hover:bg-ink-800/80
        transition-all duration-300
        ${isDeleting ? "opacity-40 scale-95 pointer-events-none" : ""}
      `}
    >
      <div className="flex gap-4">
        {/* Author avatar */}
        <div
          className={`
            flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br ${avatarGradient}
            flex items-center justify-center text-white font-display font-bold text-sm
            shadow-lg
          `}
        >
          {authorInitial}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="font-display italic text-ink-100 text-sm md:text-base leading-relaxed mb-2 line-clamp-3">
            &ldquo;{quote.text}&rdquo;
          </p>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="font-body font-medium text-gold-400 text-xs">
                {quote.author}
              </span>
              <span className="text-ink-600">·</span>
              <span className="font-mono text-xs text-ink-500">
                {formatDate(quote.createdAt)}
              </span>
            </div>

            {/* Action buttons — visible on hover */}
            <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={handleCopy}
                title="Copy quote"
                className="p-1.5 rounded-lg text-ink-500 hover:text-jade-400 hover:bg-jade-500/10 transition-all duration-150"
              >
                {copied ? <FiCheck size={13} className="text-jade-400" /> : <FiCopy size={13} />}
              </button>
              <button
                onClick={() => window.open(buildTweetUrl(quote.text, quote.author), "_blank", "noopener")}
                title="Tweet this"
                className="p-1.5 rounded-lg text-ink-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all duration-150"
              >
                <FiTwitter size={13} />
              </button>
              <button
                onClick={handleDelete}
                title={showConfirm ? "Click again to confirm delete" : "Delete quote"}
                disabled={isDeleting}
                className={`
                  p-1.5 rounded-lg transition-all duration-150
                  ${showConfirm
                    ? "text-rose-400 bg-rose-500/20 ring-1 ring-rose-500/40"
                    : "text-ink-500 hover:text-rose-400 hover:bg-rose-500/10"
                  }
                  disabled:opacity-30
                `}
              >
                {isDeleting ? (
                  <FiLoader size={13} className="animate-spin" />
                ) : (
                  <FiTrash2 size={13} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm delete banner */}
      {showConfirm && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center">
          <div className="bg-rose-950/90 backdrop-blur-xs border border-rose-700/50 rounded-b-xl px-4 py-1.5 text-xs text-rose-300 font-body">
            Click trash again to confirm deletion
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryItem;
