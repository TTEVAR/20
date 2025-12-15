const express = require("express");
const router = express.Router();
const db = require("../db");

// READ all books
router.get("/", (req, res) => {
  db.query("SELECT * FROM book", (err, rows) => {
    if (err) return res.status(500).json({ fatal: true });
    res.json(rows);
  });
});

// CREATE a new book
router.post("/", (req, res) => {
  const { name, author, isbn } = req.body;
  db.query(
    "INSERT INTO book (name, author, isbn) VALUES (?, ?, ?)",
    [name, author, isbn],
    (err, result) => {
      if (err) return res.json({ fatal: true });
      res.status(201).json({ id: result.insertId, name, author, isbn });
    }
  );
});

// UPDATE a book
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, author, isbn } = req.body;
  db.query(
    "UPDATE book SET name = ?, author = ?, isbn = ? WHERE id_book = ?",
    [name, author, isbn, id],
    (err, result) => {
      if (err) return res.json({ fatal: true });
      res.json({ affectedRows: result.affectedRows });
    }
  );
});

// DELETE a book
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM book WHERE id_book = ?", [id], (err, result) => {
    if (err) return res.json({ fatal: true });
    res.json({ affectedRows: result.affectedRows });
  });
});

module.exports = router;
