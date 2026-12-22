
let hamburgerBtn = document.getElementById("hamburgerBtn");
let navMeni = document.getElementById("navMeni");

if (hamburgerBtn && navMeni) {
    hamburgerBtn.addEventListener("click", function () {
        if (navMeni.style.display === "flex") {
            navMeni.style.display = "none";
        } else {
            navMeni.style.display = "flex";
        }
    });
}


let rezervacijaForma = document.getElementById("rezervacijaForma");
let ponudaSelect = document.getElementById("ponudaSelect");
let rezIme = document.getElementById("rezIme");
let rezEmail = document.getElementById("rezEmail");
let rezDatum = document.getElementById("rezDatum");
let rezOsobe = document.getElementById("rezOsobe");
let rezNapomena = document.getElementById("rezNapomena");
let rezPoruka = document.getElementById("rezPoruka");

let parametri = new URLSearchParams(window.location.search);
let ponuda = parametri.get("ponuda");

if (ponuda) {
    ponudaSelect.value = ponuda;
}

let danas = "";

if (rezDatum) {
    let danasDatum = new Date();
    let godina = danasDatum.getFullYear();
    let mesec = danasDatum.getMonth() + 1;
    let dan = danasDatum.getDate();

    if (mesec < 10) {
        mesec = "0" + mesec;
    }
    if (dan < 10) {
        dan = "0" + dan;
    }
    danas = godina + "-" + mesec + "-" + dan;
    rezDatum.min = danas;
}
rezervacijaForma.addEventListener("submit", function (event) {
    event.preventDefault();

    let ime = rezIme.value.trim();
    let email = rezEmail.value.trim();
    let datum = rezDatum.value;
    let osobe = Number(rezOsobe.value);
    let napomena = rezNapomena.value.trim();

    if (ime === "" || email === "" || datum === "" || osobe < 1) {
        let greska = "Popunite sva obavezna polja za rezervaciju.";
        console.warn(greska);
        rezPoruka.textContent = greska;
        return;
    }

    if (datum < danas) {
        let greska = "Datum ne može biti u prošlosti.";
        console.warn(greska);
        rezPoruka.textContent = greska;
        return;
    }

    let rezervacija = {
        ponuda: ponudaSelect.value,
        ime: ime,
        email: email,
        datum: datum,
        osobe: osobe,
        napomena: napomena
    };

    console.log("Nova rezervacija:", rezervacija);
    rezPoruka.textContent = "Rezervacija je poslata.";
    rezervacijaForma.reset();
});


let kontaktForma = document.getElementById("kontaktForma");
let imeInput = document.getElementById("imeInput");
let emailInput = document.getElementById("emailInput");
let porukaInput = document.getElementById("porukaInput");
let porukaGreska = document.getElementById("porukaGreska");

kontaktForma.addEventListener("submit", function (event) {
    event.preventDefault();

    let ime = imeInput.value.trim();
    let email = emailInput.value.trim();
    let poruka = porukaInput.value.trim();

    let podaci = {
        ime: ime,
        email: email,
        poruka: poruka
    };

    console.log("Nova poruka:", podaci);
    kontaktForma.reset();
});