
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


let trenutniSlajd = 0;

let traka = document.getElementById("traka");
let strelicaLevo = document.getElementById("strelicaLevo");
let strelicaDesno = document.getElementById("strelicaDesno");
let tacka0 = document.getElementById("tacka0");
let tacka1 = document.getElementById("tacka1");
let tacka2 = document.getElementById("tacka2");
let tackice = [tacka0, tacka1, tacka2];

function prikaziSlajd(index) {
    if (!traka) {
        return;
    }

    if (index >= tackice.length) {
        trenutniSlajd = 0;
    } else if (index < 0) {
        trenutniSlajd = tackice.length - 1;
    } else {
        trenutniSlajd = index;
    }

    traka.style.transform = "translateX(-" + (trenutniSlajd * 100) + "%)";

    tacka0.style.backgroundColor = "rgba(255, 255, 255, 0.45)";
    tacka1.style.backgroundColor = "rgba(255, 255, 255, 0.45)";
    tacka2.style.backgroundColor = "rgba(255, 255, 255, 0.45)";

    tacka0.style.transform = "scale(1)";
    tacka1.style.transform = "scale(1)";
    tacka2.style.transform = "scale(1)";

    if (trenutniSlajd === 0) {
        tacka0.style.backgroundColor = "#ffffff";
        tacka0.style.transform = "scale(1.15)";
    } else if (trenutniSlajd === 1) {
        tacka1.style.backgroundColor = "#ffffff";
        tacka1.style.transform = "scale(1.15)";
    } else {
        tacka2.style.backgroundColor = "#ffffff";
        tacka2.style.transform = "scale(1.15)";
    }
}

if (strelicaLevo) {
    strelicaLevo.addEventListener("click", function () {
        prikaziSlajd(trenutniSlajd - 1);
    });
}

if (strelicaDesno) {
    strelicaDesno.addEventListener("click", function () {
        prikaziSlajd(trenutniSlajd + 1);
    });
}

if (tacka0) {
    tacka0.addEventListener("click", function () {
        prikaziSlajd(0);
    });
}

if (tacka1) {
    tacka1.addEventListener("click", function () {
        prikaziSlajd(1);
    });
}

if (tacka2) {
    tacka2.addEventListener("click", function () {
        prikaziSlajd(2);
    });
}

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