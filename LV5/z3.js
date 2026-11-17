function napraviResurs(pocetnaKolicina) {
    if (
        typeof pocetnaKolicina !== "number" ||
        !Number.isFinite(pocetnaKolicina) ||
        pocetnaKolicina < 0
    ) {
        throw new Error("Početna količina mora biti nenegativan broj.");
    }

    let raspolozivo = pocetnaKolicina;

    return {
        potrosi: function (kolicina) {
            if (typeof kolicina !== "number" || !Number.isFinite(kolicina)) {
                return false;
            }
            if (kolicina < 0 || kolicina > raspolozivo) {
                return false;
            }
            raspolozivo -= kolicina;
            return true;
        },

        preostalo: function () {
            return raspolozivo;
        },
    };
}

const minute = napraviResurs(120);
const papir = napraviResurs(50);

console.log("Minute na početku:", minute.preostalo());
console.log("Papir na početku:", papir.preostalo());

console.log("Potroši 30 minuta:", minute.potrosi(30));
console.log("Minute preostalo:", minute.preostalo());
console.log("Papir preostalo:", papir.preostalo());

console.log("Potroši 20 listova:", papir.potrosi(20));
console.log("Papir preostalo:", papir.preostalo());
console.log("Minute preostalo:", minute.preostalo());

console.log("Potroši 100 listova:", papir.potrosi(100));
console.log("Potroši -5 minuta:", minute.potrosi(-5));
console.log("Papir preostalo:", papir.preostalo());
console.log("Minute preostalo:", minute.preostalo());

console.log("Potroši 30 listova:", papir.potrosi(30));
console.log("Papir preostalo:", papir.preostalo());
console.log("Potroši 1 list:", papir.potrosi(1));

console.log("minute.raspolozivo:", minute.raspolozivo);
minute.raspolozivo = 9999;
console.log("Minute preostalo:", minute.preostalo());
