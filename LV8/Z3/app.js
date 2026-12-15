const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
app.use(express.json());
app.use(
    session({
        secret: "neka tajna sifra",
        resave: false,
        saveUninitialized: true,
    }),
);
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

const KATEGORIJE = ["Sport", "Kultura", "Edukacija", "Volontiranje"];

app.get("/", function (req, res) {
    res.render("nacrt", { kategorije: KATEGORIJE });
});

app.get("/nacrt", function (req, res) {
    if (!req.session.nacrt) {
        return res.json({ postoji: false, poruka: "Nema sačuvanog nacrta" });
    }
    res.json({ postoji: true, nacrt: req.session.nacrt });
});

app.post("/nacrt", function (req, res) {
    const { naslov, opis, kategorija } = req.body || {};

    if (!KATEGORIJE.includes(kategorija)) {
        return res.status(400).json({ poruka: "Neispravna kategorija" });
    }

    req.session.nacrt = {
        naslov: String(naslov ?? ""),
        opis: String(opis ?? ""),
        kategorija: kategorija,
    };
    res.json({ poruka: "Nacrt je sačuvan" });
});

app.delete("/nacrt", function (req, res) {
    delete req.session.nacrt;
    res.json({ poruka: "Nacrt je obrisan" });
});

app.listen(8080);
