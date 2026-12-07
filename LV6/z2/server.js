const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const DATOTEKA = path.join(__dirname, 'podaci.csv');

function posalji(res, status, tip, tijelo, zaglavlja = {}) {
  res.writeHead(status, { 'Content-Type': tip + '; charset=utf-8', ...zaglavlja });
  res.end(tijelo);
}

function napraviSazetak(sadrzaj) {
  const redovi = sadrzaj
    .split(/\r?\n/)
    .filter(linija => linija.trim() !== '')
    .slice(1);

  let ukupnoSati = 0;
  let ukupnoZadataka = 0;

  for (const red of redovi) {
    const kolone = red.split(',');
    const sati = Number(kolone[1]);
    const zadaci = Number(kolone[2]);
    if (kolone.length !== 3 || !Number.isFinite(sati) || !Number.isFinite(zadaci)) {
      throw new Error('Neispravan red: ' + red);
    }
    ukupnoSati += sati;
    ukupnoZadataka += zadaci;
  }

  return {
    brojPredmeta: redovi.length,
    ukupnoSati,
    ukupnoZavrsenihZadataka: ukupnoZadataka,
    prosjekSati: redovi.length ? Number((ukupnoSati / redovi.length).toFixed(2)) : 0
  };
}

function uXml(sazetak) {
  const elementi = Object.entries(sazetak)
    .map(([naziv, vrijednost]) => `  <${naziv}>${vrijednost}</${naziv}>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sazetak>\n${elementi}\n</sazetak>\n`;
}

http.createServer(function (req, res) {
  const adresa = new url.URL(req.url, 'http://localhost');

  if (adresa.pathname !== '/sazetak') {
    posalji(res, 404, 'text/plain', 'Ruta ne postoji.');
    return;
  }
  if (req.method !== 'GET') {
    posalji(res, 405, 'text/plain', 'Dozvoljena je samo GET metoda.', { Allow: 'GET' });
    return;
  }

  const format = adresa.searchParams.get('format') ?? 'json';
  if (format !== 'json' && format !== 'xml') {
    posalji(res, 400, 'text/plain', 'Nepodržan format. Dozvoljeni su json i xml.');
    return;
  }

  fs.readFile(DATOTEKA, 'utf-8', function (err, sadrzaj) {
    if (err) {
      posalji(res, 500, 'text/plain', 'Čitanje podataka nije uspjelo.');
      return;
    }

    let sazetak;
    try {
      sazetak = napraviSazetak(sadrzaj);
    } catch (greska) {
      posalji(res, 500, 'text/plain', 'Datoteka s podacima nije ispravna.');
      return;
    }

    if (format === 'xml') {
      posalji(res, 200, 'application/xml', uXml(sazetak));
    } else {
      posalji(res, 200, 'application/json', JSON.stringify(sazetak));
    }
  });
}).listen(8080);
