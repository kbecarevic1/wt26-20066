const express = require("express");
const mysql = require("mysql");

const app = express();
app.use(express.json());

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "wt9"
});

app.get("/artikal/:id", function(req, res) {
    con.query("SELECT id, naziv, kolicina FROM artikli WHERE id = ?", [req.params.id], function(err, rows) {
        if (err) return res.status(500).json({ poruka: "Greška na serveru" });
        if (rows.length === 0) return res.status(404).json({ poruka: "Artikal ne postoji" });
        res.json(rows[0]);
    });
});

app.post("/izdaj", function(req, res) {
    const id = Number(req.body.id);
    const kolicina = req.body.kolicina;

    if (!Number.isInteger(kolicina) || kolicina <= 0) {
        return res.status(400).json({ poruka: "Količina mora biti pozitivan cijeli broj" });
    }

    con.query("SELECT kolicina FROM artikli WHERE id = ?", [id], function(err, rows) {
        if (err) return res.status(500).json({ poruka: "Greška na serveru" });
        if (rows.length === 0) return res.status(404).json({ poruka: "Artikal ne postoji" });

        con.query(
            "UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?",
            [kolicina, id, kolicina],
            function(err, result) {
                if (err) return res.status(500).json({ poruka: "Greška na serveru" });
                if (result.affectedRows === 0) {
                    return res.status(409).json({ poruka: "Nema dovoljno artikala na zalihama" });
                }
                res.json({ poruka: "Artikal uspješno izdan" });
            }
        );
    });
});

app.listen(3000);
