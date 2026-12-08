/*
OBJASNJENJE PROBLEMA
Express provjerava rute redom kojim su registrovane i izvrsava prvu koja odgovara.
Putanja /ponude/:id odgovara bilo kojem tekstu iza /ponude/, pa tako i rijeci
"izvjestaj". Ako je ona registrovana prva, zahtjev GET /ponude/izvjestaj
zavrsi u njoj. Ponuda s tim id-em ne postoji, pa
server vrati 404, a ruta za izvjestaj se nikada ne pozove.

IMPLEMENTIRANO RJESENJE
Konkretna ruta /ponude/izvjestaj je registrovana prije parametarske /ponude/:id.

DRUGI PRISTUP
Promijeniti putanju izvjestaja tako da se ne poklapa sa /ponude/:id, npr.
GET /izvjestaj. Tada redoslijed ruta nije bitan.
*/
const express = require("express");
const app = express();

const ponude = [
    { id: 1, naziv: "Laptop", cijena: 1500 },
    { id: 2, naziv: "Monitor", cijena: 350 },
    { id: 3, naziv: "Tastatura", cijena: 80 },
    { id: 4, naziv: "Mis", cijena: 40 },
];

app.get("/ponude/izvjestaj", function (req, res) {
    res.json({
        ukupanBroj: ponude.length,
        ukupnaVrijednost: ponude.reduce((suma, p) => suma + p.cijena, 0),
    });
});

app.get("/ponude/:id", function (req, res) {
    const ponuda = ponude.find((p) => String(p.id) === req.params.id);

    if (!ponuda) {
        res.status(404).json({
            greska: "Ponuda sa id=" + req.params.id + " ne postoji.",
        });
        return;
    }

    res.json(ponuda);
});

app.listen(8080);
