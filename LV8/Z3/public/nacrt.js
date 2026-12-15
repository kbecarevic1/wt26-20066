function posalji(metoda, url, podaci, callback) {
    let ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function () {
        if (ajax.readyState == 4) {
            let odgovor = {};
            try {
                odgovor = JSON.parse(ajax.responseText);
            } catch (e) {}
            callback(ajax.status, odgovor);
        }
    };

    ajax.open(metoda, url, true);
    if (podaci) {
        ajax.setRequestHeader("Content-Type", "application/json");
        ajax.send(JSON.stringify(podaci));
    } else {
        ajax.send();
    }
}

window.onload = function () {
    const naslov = document.getElementById("naslov");
    const opis = document.getElementById("opis");
    const kategorija = document.getElementById("kategorija");
    const poruka = document.getElementById("poruka");

    posalji("GET", "/nacrt", null, function (status, odg) {
        if (status == 200 && odg.postoji) {
            naslov.value = odg.nacrt.naslov;
            opis.value = odg.nacrt.opis;
            kategorija.value = odg.nacrt.kategorija;
        }
    });

    document.getElementById("sacuvaj").addEventListener("click", function () {
        const podaci = {
            naslov: naslov.value,
            opis: opis.value,
            kategorija: kategorija.value,
        };
        posalji("POST", "/nacrt", podaci, function (status, odg) {
            poruka.textContent = odg.poruka || "Greška pri slanju zahtjeva";
        });
    });

    document.getElementById("obrisi").addEventListener("click", function () {
        posalji("DELETE", "/nacrt", null, function (status, odg) {
            if (status == 200) {
                naslov.value = "";
                opis.value = "";
                kategorija.value = "";
            }
            poruka.textContent = odg.poruka || "Greška pri brisanju";
        });
    });
};
