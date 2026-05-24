// utils/helpers.js — Small utility functions

/** Format a date string into a human-readable relative time */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
};

/** Copy text to clipboard, returns success boolean */
export const copyToClipboard = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback for HTTP or older browsers
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    return true;
  } catch {
    return false;
  }
};

/** Build a Twitter/X share URL for a quote */
export const buildTweetUrl = (text, author) => {
  const tweet = `"${text}" — ${author}\n\n#QuoteVault #Wisdom`;
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}`;
};

/** Truncate long text with an ellipsis */
export const truncate = (str, maxLength = 120) => {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength).trim() + "…";
};

/** Generate a deterministic pastel color from a string (for author avatars) */
export const stringToColor = (str) => {
  const colors = [
    "from-gold-400 to-gold-600",
    "from-jade-400 to-jade-600",
    "from-purple-400 to-purple-600",
    "from-blue-400 to-blue-600",
    "from-rose-400 to-rose-600",
    "from-indigo-400 to-indigo-600",
    "from-teal-400 to-teal-600",
    "from-orange-400 to-orange-600",
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};
