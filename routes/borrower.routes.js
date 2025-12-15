const express = require("express");
const router = express.Router();
const db = require("../db");

// READ all borrowers
router.get("/", (req, res) => {
  db.query("SELECT * FROM borrower", (err, rows) => {
    if (err) return res.json({ fatal: true });
    res.json(rows);
  });
});

// CREATE a new borrower
router.post("/", (req, res) => {
  const { fname, lname, streetAddress } = req.body;
  db.query(
    "INSERT INTO borrower (fname, lname, streetAddress) VALUES (?, ?, ?)",
    [fname, lname, streetAddress],
    (err, result) => {
      if (err) return res.json({ fatal: true });
      res.json({ id: result.insertId, fname, lname, streetAddress });
    }
  );
});

// UPDATE a borrower
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { fname, lname, streetAddress } = req.body;
  db.query(
    "UPDATE borrower SET fname = ?, lname = ?, streetAddress = ? WHERE id_borrower = ?",
    [fname, lname, streetAddress, id],
    (err, result) => {
      if (err) return res.json({ fatal: true });
      res.json({ affectedRows: result.affectedRows });
    }
  );
});

// DELETE a borrower
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM borrower WHERE id_borrower = ?", [id], (err, result) => {
    if (err) return res.json({ fatal: true });
    res.json({ affectedRows: result.affectedRows });
  });
});

module.exports = router;
