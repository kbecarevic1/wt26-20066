const http = require('http');
const fs = require('fs');
const path = require('path');

const DATOTEKA = path.join(__dirname, 'imenik.txt');

function posaljiJson(res, status, objekat, zaglavlja = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...zaglavlja
  });
  res.end(JSON.stringify(objekat));
}

http.createServer(function (req, res) {
  if (req.method !== 'GET') {
    posaljiJson(res, 405, { greska: 'Dozvoljena je samo GET metoda.' }, { Allow: 'GET' });
    return;
  }

  fs.readFile(DATOTEKA, function (err, data) {
    if (err) {
      posaljiJson(res, 500, { greska: 'Čitanje imenika nije uspjelo.' });
      return;
    }

    const kontakti = data.toString('utf-8')
      .split(/\r?\n/)
      .filter(linija => linija.trim() !== '')
      .map(function (linija) {
        const [ime, prezime, adresa, broj_telefona] = linija.split(',').map(v => v.trim());
        return { ime, prezime, adresa, broj_telefona };
      });

    posaljiJson(res, 200, kontakti);
  });
}).listen(8080);
