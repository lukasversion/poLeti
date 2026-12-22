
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