const express = require("express");
const path = require("path");

const app = express();
const PRAG = 60;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "forma.html"));
});

app.post("/procjena", function (req, res) {
    const { naziv, trajanje } = req.body || {};

    if (typeof naziv !== "string" || naziv.trim() === "") {
        res.status(400).json({ greska: "Naziv aktivnosti je obavezan." });
        return;
    }

    const broj = Number(String(trajanje)); // posto iz forme sve stize kao string a json moze oboje

    if (!Number.isFinite(broj) || broj <= 0) {
        res.status(400).json({
            greska: "Trajanje mora biti pozitivan i konacan broj.",
        });
        return;
    }

    res.json({
        naziv: naziv.trim(),
        oznaka: broj <= PRAG ? "kratka" : "duga",
    });
});

app.use(function (err, req, res, next) {
    res.status(err.status || 500).json({
        greska: "Zahtjev nije moguce obraditi.",
    });
});

app.listen(8080);
