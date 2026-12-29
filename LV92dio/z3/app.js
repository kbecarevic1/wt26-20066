const express = require("express");
const mysql = require("mysql");

const app = express();

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "wt9"
});

app.get("/pregled", function(req, res) {
    con.query("SELECT * FROM stavka", function(err, rows) {
        if (err) return res.status(500).json({ poruka: "Greška pri izvršavanju upita" });
        if (rows.length === 0) return res.json({ poruka: "Tabela je prazna" });

        const kategorije = {};
        let ukupnoStavki = 0;
        let ukupnaKolicina = 0;

        rows.forEach(function(s) {
            if (!kategorije[s.kategorija]) {
                kategorije[s.kategorija] = { kategorija: s.kategorija, brojStavki: 0, kolicina: 0 };
            }
            kategorije[s.kategorija].brojStavki++;
            kategorije[s.kategorija].kolicina += s.kolicina;
            ukupnoStavki++;
            ukupnaKolicina += s.kolicina;
        });

        res.json({
            kategorije: Object.values(kategorije),
            ukupnoStavki: ukupnoStavki,
            ukupnaKolicina: ukupnaKolicina
        });
    });
});

app.listen(3000);
