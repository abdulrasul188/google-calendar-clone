const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./calendar.db");

db.run("CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY, title TEXT, date TEXT)");

module.exports = db;
