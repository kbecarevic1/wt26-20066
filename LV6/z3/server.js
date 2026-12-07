const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const DATOTEKA = path.join(__dirname, "katalog.csv");

function uXmlTekst(vrijednost) {
    return String(vrijednost)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function posaljiXml(res, status, korijen, polja, zaglavlja = {}) {
    const elementi = Object.entries(polja)
        .map(([naziv, v]) => `  <${naziv}>${uXmlTekst(v)}</${naziv}>`)
        .join("\n");
    res.writeHead(status, {
        "Content-Type": "application/xml; charset=utf-8",
        ...zaglavlja,
    });
    res.end(
        `<?xml version="1.0" encoding="UTF-8"?>\n<${korijen}>\n${elementi}\n</${korijen}>\n`,
    );
}

function posaljiGresku(res, status, poruka, zaglavlja) {
    posaljiXml(res, status, "greska", { poruka }, zaglavlja);
}

http.createServer(function (req, res) {
    const adresa = new url.URL(req.url, "http://localhost");

    if (adresa.pathname !== "/provjera") {
        posaljiGresku(res, 404, "Ruta ne postoji.");
        return;
    }
    if (req.method !== "POST") {
        posaljiGresku(res, 405, "Dozvoljena je samo POST metoda.", {
            Allow: "POST",
        });
        return;
    }

    let tijelo = "";
    req.setEncoding("utf8");
    req.on("data", function (dio) {
        tijelo += dio;
    });
    req.on("end", function () {
        const parametri = new url.URLSearchParams(tijelo);
        const sifra = parametri.get("sifra");
        const kolicinaTekst = parametri.get("kolicina");
        const kolicina = Number(kolicinaTekst);

        if (!sifra) {
            posaljiGresku(res, 400, "Polje sifra je obavezno.");
            return;
        }
        if (
            !/^\d+$/.test(kolicinaTekst ?? "") ||
            !Number.isSafeInteger(kolicina) ||
            kolicina === 0
        ) {
            posaljiGresku(
                res,
                400,
                "Kolicina mora biti pozitivan cijeli broj.",
            );
            return;
        }

        fs.readFile(DATOTEKA, "utf-8", function (err, sadrzaj) {
            if (err) {
                posaljiGresku(res, 500, "Citanje kataloga nije uspjelo.");
                return;
            }

            const artikal = sadrzaj
                .split(/\r?\n/)
                .slice(1)
                .map((linija) => linija.split(","))
                .find((kolone) => kolone[0] === sifra);

            if (!artikal) {
                posaljiGresku(
                    res,
                    404,
                    "Artikal s trazenom sifrom ne postoji.",
                );
                return;
            }

            const dostupno = Number(artikal[2]);
            if (
                artikal[2] === undefined ||
                artikal[2].trim() === "" ||
                !Number.isInteger(dostupno) ||
                dostupno < 0
            ) {
                posaljiGresku(res, 500, "Katalog sadrzi neispravan podatak.");
                return;
            }

            posaljiXml(res, 200, "provjera", {
                sifra,
                trazenaKolicina: kolicina,
                dostupnaKolicina: dostupno,
                mozeSeIzdati: kolicina <= dostupno,
            });
        });
    });
}).listen(8080);
