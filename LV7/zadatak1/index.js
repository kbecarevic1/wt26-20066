const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const IMENIK = path.join(__dirname, "imenik.txt");

app.use(express.urlencoded({ extended: true }));

function escapeHtml(tekst) {
    return tekst
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function redTabele(linija) {
    const dijelovi = linija.split(",");
    const ime = dijelovi.shift();
    const prezime = dijelovi.shift();
    const broj = dijelovi.pop();
    const adresa = dijelovi.join(",");

    const celije = [ime, prezime, adresa, broj]
        .map((c) => "<td>" + escapeHtml(c || "") + "</td>")
        .join("");
    return "<tr>" + celije + "</tr>";
}

app.get("/unos", function (req, res) {
    res.sendFile(path.join(__dirname, "forma.html"));
});

app.post("/", function (req, res) {
    const tijelo = req.body;

    const novaLinija =
        tijelo.ime +
        "," +
        tijelo.prezime +
        "," +
        tijelo.adresa +
        "," +
        tijelo.broj_telefona;

    fs.appendFile(IMENIK, novaLinija + "\r\n", function (err) {
        if (err) {
            res.status(500).send("Upis nije uspio.");
            return;
        }

        fs.readFile(IMENIK, "utf8", function (err, sadrzaj) {
            if (err) {
                res.status(500).send("Citanje nije uspjelo.");
                return;
            }

            const redovi = sadrzaj
                .split(/\r?\n/)
                .filter((linija) => linija !== "")
                .map(redTabele)
                .join("\n");

            res.send(`<!DOCTYPE html>
<html lang="bs">
<head><meta charset="UTF-8"><title>Imenik</title></head>
<body>
<h1>Imenik</h1>
<table border="1">
<tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr>
${redovi}
</table>
<a href="/unos">Novi unos</a>
</body>
</html>`);
        });
    });
});

app.listen(8080);
