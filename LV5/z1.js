function dodajDva(broj) {
    return broj + 2;
}

console.log(dodajDva(1));
console.log(dodajDva(2));
console.log(dodajDva(10));

function jednom(callback) {
    let pozvana = false;
    let rezultat;

    return function (...argumenti) {
        if (!pozvana) {
            rezultat = callback(...argumenti);
            pozvana = true;
        }
        return rezultat;
    };
}

const jednomFunkcija = jednom(dodajDva);
console.log(jednomFunkcija(4));
console.log(jednomFunkcija(10));
console.log(jednomFunkcija(9001));
