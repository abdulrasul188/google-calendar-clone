const router = require("express").Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.all("SELECT * FROM events", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { title, date } = req.body;
  db.run("INSERT INTO events(title, date) VALUES(?, ?)", [title, date], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: this.lastID });
  });
});

module.exports = router;
