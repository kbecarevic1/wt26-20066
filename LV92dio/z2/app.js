const express = require("express");
const mysql = require("mysql");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "wt9"
});

app.get("/prijave", function(req, res) {
    con.query("SELECT id, naziv FROM prijave", function(err, rows) {
        if (err) return res.status(500).json({ poruka: "Greška na serveru" });
        res.json(rows.map(r => ({ id: r.id, naziv: r.naziv })));
    });
});

app.get("/prijave/:id", function(req, res) {
    con.query("SELECT id, naziv FROM prijave WHERE id = ?", [req.params.id], function(err, rows) {
        if (err) return res.status(500).json({ poruka: "Greška na serveru" });
        if (rows.length === 0) return res.status(404).json({ poruka: "Prijava ne postoji" });
        res.json({ id: rows[0].id, naziv: rows[0].naziv });
    });
});

app.listen(3000);
