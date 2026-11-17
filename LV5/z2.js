function napraviProfil() {
    let profil = { naziv: "Početni" };
    return {
        pregled: function () {
            return profil;
        },
        postaviNaziv: function (n) {
            profil.naziv = n;
        },
    };
}

const p1 = napraviProfil();
const dobijeni = p1.pregled();
dobijeni.naziv = "Hakovano";

console.log(p1.pregled().naziv);

function napraviSigurniProfil() {
    let profil = { naziv: "Početni", brojIzmjena: 0 };

    return {
        pregled: function () {
            return {
                naziv: profil.naziv,
                brojIzmjena: profil.brojIzmjena,
            };
        },
        postaviNaziv: function (n) {
            profil.naziv = n;
            profil.brojIzmjena++;
        },
    };
}

const p2 = napraviSigurniProfil();
const kopija = p2.pregled();
kopija.naziv = "Hakovano";
kopija.brojIzmjena = 100;

console.log(p2.pregled());

p2.postaviNaziv("Novi naziv");
console.log(p2.pregled());
