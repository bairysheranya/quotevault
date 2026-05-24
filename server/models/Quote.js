// models/Quote.js — Mongoose schema & model for saved quotes
const mongoose = require("mongoose");

const quoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, "Quote text is required"],
      trim: true,
      maxlength: [2000, "Quote text cannot exceed 2000 characters"],
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
      default: "Unknown",
      maxlength: [200, "Author name cannot exceed 200 characters"],
    },
    // Source API tag — useful for filtering/attribution later
    source: {
      type: String,
      default: "quotable.io",
    },
    // Original API ID to prevent duplicates efficiently
    externalId: {
      type: String,
      sparse: true, // allows null but enforces uniqueness when present
    },
  },
  {
    // Automatically adds createdAt & updatedAt fields
    timestamps: true,
  }
);

// ── Indexes ─────────────────────────────────────────────────────────────────
// Compound index: duplicate detection uses both text + author
quoteSchema.index({ text: 1, author: 1 }, { unique: true });
// Sort-by-newest queries are very common, so index createdAt descending
quoteSchema.index({ createdAt: -1 });
// Full-text search index for the history search feature
quoteSchema.index({ text: "text", author: "text" });

// ── Virtual ─────────────────────────────────────────────────────────────────
// Handy shortcut: quote.preview returns first 100 chars
quoteSchema.virtual("preview").get(function () {
  return this.text.length > 100 ? this.text.slice(0, 100) + "…" : this.text;
});

// Ensure virtuals are serialised when converting to JSON/Object
quoteSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Quote", quoteSchema);
