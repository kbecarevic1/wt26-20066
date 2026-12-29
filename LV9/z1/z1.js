const reA = /^\d+_.{2,}$/;
const reB = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

const testoviA = ["123_ab", "5_abc", "123_a", "abc_12", "12ab"];
const testoviB = ["15-03-2024", "01-12-1999", "32-01-2024", "15-13-2024", "1-3-2024"];

console.log("a)");
testoviA.forEach(t => console.log(t, reA.test(t)));

console.log("b)");
testoviB.forEach(t => console.log(t, reB.test(t)));
