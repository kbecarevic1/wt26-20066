const re = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

function maskirajSve(tekst) {
    return tekst.replace(re, "[$1-****]");
}

function maskirajPrveDvije(tekst) {
    return tekst.replace(re, "[$1-**$3]");
}

const tekst = "Zadatak [ABC-1234] je povezan sa [XYZ-9876], a [abc-1234] i [ABCD-1234] nisu oznake.";

console.log(tekst.match(re));
console.log(maskirajSve(tekst));
console.log(maskirajPrveDvije(tekst));
