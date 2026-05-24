// components/HistorySection.jsx — Quote history list with search + controls
import { FiSearch, FiTrash, FiRefreshCw, FiInbox } from "react-icons/fi";
import HistoryItem from "./HistoryItem";

// ── Skeleton for loading state ────────────────────────────────────────────────
const HistorySkeleton = () => (
  <div className="space-y-3">
    {[...Array(4)].map((_, i) => (
      <div
        key={i}
        className="bg-ink-800/40 border border-ink-700/30 rounded-xl p-5 animate-pulse"
        style={{ animationDelay: `${i * 100}ms` }}
      >
        <div className="flex gap-4">
          <div className="w-9 h-9 rounded-full bg-ink-700 flex-shrink-0" />
          <div className="flex-1 space-y-2.5">
            <div className="h-3 bg-ink-700 rounded w-full" />
            <div className="h-3 bg-ink-700 rounded w-4/5" />
            <div className="h-3 bg-ink-700 rounded w-1/4" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
const HistorySection = ({
  quotes,
  loading,
  error,
  search,
  onSearch,
  onDelete,
  onClear,
  deletingId,
  clearing,
}) => {
  return (
    <section>
      {/* Section header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl text-ink-100">Vault History</h2>
          <p className="font-body text-sm text-ink-400 mt-0.5">
            {loading
              ? "Loading…"
              : `${quotes.length} quote${quotes.length !== 1 ? "s" : ""} collected`}
          </p>
        </div>
        {/* Clear all button */}
        {quotes.length > 0 && (
          <button
            onClick={onClear}
            disabled={clearing}
            className="
              flex items-center gap-2 px-4 py-2 rounded-lg font-body text-xs font-medium
              text-ink-400 border border-ink-700 hover:border-rose-500/50 hover:text-rose-400
              transition-all duration-200 disabled:opacity-40
            "
          >
            {clearing ? (
              <FiRefreshCw className="animate-spin" size={13} />
            ) : (
              <FiTrash size={13} />
            )}
            {clearing ? "Clearing…" : "Clear All"}
          </button>
        )}
      </div>

      {/* Search bar */}
      <div className="relative mb-5">
        <FiSearch
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500 pointer-events-none"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search quotes or authors…"
          className="
            w-full bg-ink-800/60 border border-ink-700/60 rounded-xl
            pl-10 pr-4 py-3
            font-body text-sm text-ink-200 placeholder:text-ink-600
            focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20
            transition-all duration-200
          "
        />
        {search && (
          <button
            onClick={() => onSearch("")}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-500 hover:text-ink-300 text-xs font-mono"
          >
            ✕
          </button>
        )}
      </div>

      {/* Content */}
      {loading ? (
        <HistorySkeleton />
      ) : error ? (
        <div className="text-center py-12 border border-rose-500/20 rounded-xl bg-rose-950/20">
          <div className="text-3xl mb-2">⚠️</div>
          <p className="text-rose-400 font-body text-sm">{error}</p>
        </div>
      ) : quotes.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-ink-700/50 rounded-xl">
          <FiInbox className="mx-auto text-ink-600 mb-3" size={36} />
          <p className="font-display text-lg text-ink-400 italic">
            {search ? "No quotes match your search" : "Your vault is empty"}
          </p>
          <p className="font-body text-xs text-ink-600 mt-1">
            {search
              ? "Try a different keyword"
              : "Generate your first quote above to get started"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {quotes.map((quote, i) => (
            <div
              key={quote._id}
              className="animate-slide-up"
              style={{ animationDelay: `${Math.min(i * 40, 400)}ms` }}
            >
              <HistoryItem
                quote={quote}
                onDelete={onDelete}
                isDeleting={deletingId === quote._id}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default HistorySection;
