// App.jsx — Root application component
import { useCallback } from "react";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import QuoteCard from "./components/QuoteCard";
import HistorySection from "./components/HistorySection";
import { useRandomQuote, useQuoteHistory } from "./hooks/useQuotes";

const App = () => {
  const {
    quotes,
    loading: historyLoading,
    error: historyError,
    search,
    deletingId,
    clearing,
    handleSearch,
    prependQuote,
    remove,
    clear,
  } = useQuoteHistory();

  // When a new unique quote is generated, prepend it to history without a full refetch
  const handleNewQuote = useCallback(
    (newQuote) => {
      prependQuote(newQuote);
    },
    [prependQuote]
  );

  const { quote, loading: quoteLoading, error: quoteError, generate } = useRandomQuote(handleNewQuote);

  return (
    <>
      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            fontFamily: "'DM Sans', system-ui, sans-serif",
            fontSize: "13px",
          },
        }}
      />

      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
        {/* Top-left glow */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />
        {/* Bottom-right glow */}
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        {/* Center subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Page layout */}
      <div className="relative min-h-screen">
        <div className="max-w-2xl mx-auto px-4 pb-24">
          {/* Hero header */}
          <Header quoteCount={quotes.length} />

          {/* Quote generator card */}
          <div className="mb-12">
            <QuoteCard
              quote={quote}
              loading={quoteLoading}
              error={quoteError}
              onGenerate={generate}
            />
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-ink-800" />
            <span className="font-mono text-xs text-ink-600 tracking-widest">VAULT</span>
            <div className="flex-1 h-px bg-ink-800" />
          </div>

          {/* Quote history */}
          <HistorySection
            quotes={quotes}
            loading={historyLoading}
            error={historyError}
            search={search}
            onSearch={handleSearch}
            onDelete={remove}
            onClear={clear}
            deletingId={deletingId}
            clearing={clearing}
          />
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-ink-800/50">
          <p className="font-mono text-xs text-ink-700">
            QuoteVault · Built with React + Express + MongoDB
          </p>
        </footer>
      </div>
    </>
  );
};

export default App;
