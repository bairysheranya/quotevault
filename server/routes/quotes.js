// routes/quotes.js — All quote-related API routes
const express = require("express");
const axios = require("axios");
const Quote = require("../models/Quote");

const router = express.Router();

// ── Helper: Fetch from external quote APIs with fallback ─────────────────────
const fetchExternalQuote = async () => {
  // Primary API
  try {
    const { data } = await axios.get("https://api.quotable.io/random", {
      timeout: 5000,
      params: { minLength: 50, maxLength: 300 },
    });
    return {
      text: data.content,
      author: data.author,
      externalId: data._id,
      source: "quotable.io",
    };
  } catch (primaryErr) {
    console.warn("⚠️  Primary API failed, trying fallback…", primaryErr.message);
  }

  // Fallback API
  try {
    const { data } = await axios.get("https://dummyjson.com/quotes/random", {
      timeout: 5000,
    });
    return {
      text: data.quote,
      author: data.author,
      externalId: String(data.id),
      source: "dummyjson.com",
    };
  } catch (fallbackErr) {
    console.error("❌ Both APIs failed:", fallbackErr.message);
    throw new Error("Unable to fetch a quote right now. Please try again.");
  }
};

// ── GET /api/quote/random ────────────────────────────────────────────────────
// Fetches a random quote, saves it (if not duplicate), returns it
router.get("/quote/random", async (req, res, next) => {
  try {
    const quoteData = await fetchExternalQuote();

    // Try to save; catch duplicate gracefully
    let quote;
    let isDuplicate = false;

    try {
      quote = await Quote.create(quoteData);
    } catch (err) {
      if (err.code === 11000) {
        // Duplicate detected — fetch the existing record to return it
        isDuplicate = true;
        quote = await Quote.findOne({
          text: quoteData.text,
          author: quoteData.author,
        });
      } else {
        throw err; // Re-throw unexpected errors
      }
    }

    res.json({
      success: true,
      data: quote,
      isDuplicate,
      message: isDuplicate
        ? "This quote was already in your history."
        : "New quote saved!",
    });
  } catch (error) {
    next(error);
  }
});

// ── GET /api/quotes ──────────────────────────────────────────────────────────
// Returns all saved quotes, newest first; optional ?search= param
router.get("/quotes", async (req, res, next) => {
  try {
    const { search, page = 1, limit = 50 } = req.query;

    let query = {};

    // Full-text search when ?search= is provided
    if (search && search.trim()) {
      query = { $text: { $search: search.trim() } };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [quotes, total] = await Promise.all([
      Quote.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(), // lean() returns plain objects — faster for read-only ops
      Quote.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: quotes,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
});

// ── DELETE /api/quotes/:id ───────────────────────────────────────────────────
// Deletes a single quote by MongoDB _id
router.delete("/quotes/:id", async (req, res, next) => {
  try {
    const quote = await Quote.findByIdAndDelete(req.params.id);

    if (!quote) {
      return res.status(404).json({
        success: false,
        error: "Quote not found.",
        code: "NOT_FOUND",
      });
    }

    res.json({
      success: true,
      message: "Quote deleted successfully.",
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
});

// ── DELETE /api/quotes ───────────────────────────────────────────────────────
// Clears entire history — use with caution!
router.delete("/quotes", async (req, res, next) => {
  try {
    const result = await Quote.deleteMany({});
    res.json({
      success: true,
      message: `Cleared ${result.deletedCount} quotes from history.`,
      data: { deletedCount: result.deletedCount },
    });
  } catch (error) {
    next(error);
  }
});

// ── GET /api/quotes/stats ────────────────────────────────────────────────────
// Returns some fun stats about the collection
router.get("/quotes/stats", async (req, res, next) => {
  try {
    const [total, sources] = await Promise.all([
      Quote.countDocuments(),
      Quote.aggregate([
        { $group: { _id: "$source", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.json({ success: true, data: { total, sources } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
