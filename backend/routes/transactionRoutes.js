const express = require("express");
const Transaction = require("../models/Transaction");
const protect = require("../middleware/auth");

const router = express.Router();

// All routes below require a valid token
router.use(protect);

// @route   GET /api/transactions
// @desc    Get all transactions for logged in user (with optional filters)
router.get("/", async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;
    const filter = { user: req.user.id };

    if (type) filter.type = type;
    if (category) filter.category = category;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(filter).sort({ date: -1 });

    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    res.json({
      transactions,
      summary: {
        income,
        expense,
        balance: income - expense,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/transactions
// @desc    Create a new transaction
router.post("/", async (req, res) => {
  try {
    const { type, category, amount, description, date } = req.body;

    if (!type || !category || amount === undefined) {
      return res.status(400).json({ message: "type, category and amount are required" });
    }

    const transaction = await Transaction.create({
      user: req.user.id,
      type,
      category,
      amount,
      description,
      date,
    });

    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/transactions/:id
// @desc    Get a single transaction
router.get("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user.id });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT /api/transactions/:id
// @desc    Update a transaction
router.put("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user.id });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });

    const { type, category, amount, description, date } = req.body;

    if (type !== undefined) transaction.type = type;
    if (category !== undefined) transaction.category = category;
    if (amount !== undefined) transaction.amount = amount;
    if (description !== undefined) transaction.description = description;
    if (date !== undefined) transaction.date = date;

    const updated = await transaction.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   DELETE /api/transactions/:id
// @desc    Delete a transaction
router.delete("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json({ message: "Transaction deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
