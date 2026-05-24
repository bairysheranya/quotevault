// hooks/useQuotes.js — Custom React hooks for all quote operations
import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import {
  fetchRandomQuote,
  getQuoteHistory,
  deleteQuote,
  clearHistory,
} from "../services/api";

// ── useRandomQuote ────────────────────────────────────────────────────────────
/** Manages state for fetching and displaying a single random quote */
export const useRandomQuote = (onNewQuote) => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchRandomQuote();
      setQuote(result.data);

      if (result.isDuplicate) {
        toast("Already in your vault!", {
          icon: "📚",
          style: { background: "#2d2d4a", color: "#fde68a", border: "1px solid #404060" },
        });
      } else {
        toast.success("New quote added to vault!", {
          style: { background: "#2d2d4a", color: "#6ee7b7", border: "1px solid #10b981" },
        });
        // Notify parent so history auto-refreshes
        if (onNewQuote) onNewQuote(result.data);
      }
    } catch (err) {
      const msg = err.displayMessage || "Failed to fetch quote";
      setError(msg);
      toast.error(msg, {
        style: { background: "#2d2d4a", color: "#fb7185", border: "1px solid #f43f5e" },
      });
    } finally {
      setLoading(false);
    }
  }, [onNewQuote]);

  return { quote, loading, error, generate };
};

// ── useQuoteHistory ───────────────────────────────────────────────────────────
/** Manages the full quote history list, search, delete, and clear */
export const useQuoteHistory = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [clearing, setClearing] = useState(false);
  const searchTimeout = useRef(null);

  // Fetch history from API
  const fetchHistory = useCallback(async (searchTerm = "") => {
    setLoading(true);
    setError(null);
    try {
      const result = await getQuoteHistory(searchTerm);
      setQuotes(result.data);
    } catch (err) {
      setError(err.displayMessage || "Failed to load history");
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  // Debounced search
  const handleSearch = useCallback(
    (value) => {
      setSearch(value);
      clearTimeout(searchTimeout.current);
      searchTimeout.current = setTimeout(() => {
        fetchHistory(value);
      }, 400); // 400ms debounce
    },
    [fetchHistory]
  );

  // Add a newly-generated quote to top of list without full refetch
  const prependQuote = useCallback((newQuote) => {
    setQuotes((prev) => {
      // Don't add if already in list (shouldn't happen, but safe)
      if (prev.some((q) => q._id === newQuote._id)) return prev;
      return [newQuote, ...prev];
    });
  }, []);

  // Delete single quote
  const remove = useCallback(async (id) => {
    setDeletingId(id);
    try {
      await deleteQuote(id);
      setQuotes((prev) => prev.filter((q) => q._id !== id));
      toast.success("Quote removed from vault", {
        style: { background: "#2d2d4a", color: "#6ee7b7", border: "1px solid #10b981" },
      });
    } catch (err) {
      toast.error(err.displayMessage || "Failed to delete", {
        style: { background: "#2d2d4a", color: "#fb7185", border: "1px solid #f43f5e" },
      });
    } finally {
      setDeletingId(null);
    }
  }, []);

  // Clear entire history
  const clear = useCallback(async () => {
    setClearing(true);
    try {
      await clearHistory();
      setQuotes([]);
      toast.success("Vault cleared!", {
        style: { background: "#2d2d4a", color: "#6ee7b7", border: "1px solid #10b981" },
      });
    } catch (err) {
      toast.error(err.displayMessage || "Failed to clear history", {
        style: { background: "#2d2d4a", color: "#fb7185", border: "1px solid #f43f5e" },
      });
    } finally {
      setClearing(false);
    }
  }, []);

  return {
    quotes,
    loading,
    error,
    search,
    deletingId,
    clearing,
    handleSearch,
    prependQuote,
    remove,
    clear,
    refetch: fetchHistory,
  };
};
