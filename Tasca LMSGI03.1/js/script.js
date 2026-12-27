//2.1-TÍTOL DINÀMIC
document.addEventListener("DOMContentLoaded", () => {
  const subtitol = document.getElementById("subtitol");
  if (subtitol) {
    subtitol.textContent = "Pràctica JS - DOM";


//2.2-GESTIÓ DE LLISTA
const llista = document.getElementById("llista-dom");
const accionsLlista = document.querySelector("#ex-llista .accions");

if (llista && accionsLlista) {
  //BOTÓ-->("AFEGEIX ELEMENT")
  const btnAfegeix = document.createElement("button");
  btnAfegeix.textContent = "Afegeix element";
  btnAfegeix.addEventListener("click", () => {
    const text = prompt("Introdueix el text del nou element:");
    if (text !== null && text.trim() !== "") {
      const li = document.createElement("li");
      li.textContent = text.trim();
      llista.appendChild(li);
    }
  });
  //BOTÓ-->(BUIDA LLISTA)
  const btnBuida = document.createElement("button");
  btnBuida.textContent = "Buida llista";
  btnBuida.addEventListener("click", () => {
    llista.innerHTML = "";
  });

  accionsLlista.appendChild(btnAfegeix);
  accionsLlista.appendChild(btnBuida);
  }
}
//2.3-TAULA DINÀMICA
const taula = document.getElementById("taula-dades");
const accionsTaula = document.querySelector("#ex-taula .accions");

if (taula && accionsTaula) {
  const tbody = taula.querySelector("tbody") || taula;
  const btnNovaFila = document.createElement("button");
  btnNovaFila.textContent = "Nova fila";

  btnNovaFila.addEventListener("click", () => {
    const numeroAleatori = Math.floor(Math.random() * 50) + 1;
    const ara = new Date();
    const dia = String(ara.getDate()).padStart(2, "0");
    const mes = String(ara.getMonth() + 1).padStart(2, "0");
    const any = ara.getFullYear();
    const dataFormatada = `${dia}/${mes}/${any}`;
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>Registre</td><td>${numeroAleatori}</td><td>${dataFormatada}</td>`;
    tbody.appendChild(fila);
  });

  accionsTaula.appendChild(btnNovaFila);
}

//2.4-MODE NIT
const accionsMode = document.querySelector("#ex-mode .accions");
if (accionsMode) {
  const btnModeNit = document.createElement("button");
  btnModeNit.textContent = "Mode nit";
  btnModeNit.addEventListener("click", () => {
    document.body.classList.toggle("nit");
  });

  accionsMode.appendChild(btnModeNit);
}

//2.5-ESDEVENIMENTS DE TECLAT(CLICK SOBRE <li>)
const llistaClick = document.getElementById("llista-dom");
  if (llistaClick) {
  llistaClick.addEventListener("click", (event) => {
    const li = event.target.closest("li");
    if (li && llistaClick.contains(li)) {
      console.log(li.textContent);
    }
  });
}

//EXERCICI 3-FORMULARI I VALIDACIÓ EN JAVASCRIPT (creació de <span class="error")
const camps = {
  nomUsuari: document.getElementById("nomUsuari"),
  emailUsuari: document.getElementById("emailUsuari"),
  pw1: document.getElementById("pw1"),
  pw2: document.getElementById("pw2"),
  codiPostal: document.getElementById("codiPostal"),
  idioma: document.getElementById("idioma"),
};

const errors = {};

Object.entries(camps).forEach(([clau, camp]) => {
  if (!camp) return;
  const span = document.createElement("span");
  span.className = "error";
  camp.insertAdjacentElement("afterend", span); // es col·loca just sota el camp
  errors[clau] = span;
});

//EXERCICI 3-FORMULARI I VALIDACIÓ EN JAVASCRIPT (validacions a implementar)
function validarCamp(clau) {
  const camp = camps[clau];
  const spanError = errors[clau];
  if (!camp || !spanError) return false;

  const valor = camp.value.trim();
  let missatge = "";

  if (clau === "nomUsuari") {
    if (!/^[A-Za-z0-9]{5,}$/.test(valor)) {
      missatge = "Mínim 5 caràcters, només lletres i números (sense espais).";
    }
  } else if (clau === "emailUsuari") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
      missatge = "Introdueix un correu vàlid (ha de contenir @ i .).";
    }
  } else if (clau === "pw1") {
    if (camp.value.length < 8) {
      missatge = "La contrasenya ha de tenir mínim 8 caràcters.";
    }
  } else if (clau === "pw2") {
    if (!camp.value || camp.value !== camps.pw1.value) {
      missatge = "Ha de coincidir exactament amb la contrasenya.";
    }
  } else if (clau === "codiPostal") {
    if (!/^\d{5}$/.test(valor)) {
      missatge = "El codi postal ha de tenir exactament 5 dígits numèrics.";
    }
  } else if (clau === "idioma") {
    if (!camp.value) {
      missatge = "Has de seleccionar una opció vàlida.";
    }
  }

  spanError.textContent = missatge;
  return missatge === "";
}

//EXERCICI 3- FORMULARI I VALIDACIÓ EN JAVASCRIPT (validació en temps real i control del botó)
const form = document.getElementById("form-registre");
const btnRegistre = document.getElementById("btn-registre");
const resultat = document.getElementById("resultat");

function campEsValid(clau) {
  const camp = camps[clau];
  if (!camp) return false;
  const valor = camp.value.trim();

  if (clau === "nomUsuari") return /^[A-Za-z0-9]{5,}$/.test(valor);
  if (clau === "emailUsuari") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  if (clau === "pw1") return camp.value.length >= 8;
  if (clau === "pw2") return camp.value.length > 0 && camp.value === camps.pw1.value;
  if (clau === "codiPostal") return /^\d{5}$/.test(valor);
  if (clau === "idioma") return Boolean(camp.value);
  return false;
}

function actualitzarBoto() {
  if (!btnRegistre) return false;
  const totValid = Object.keys(camps).every((clau) => campEsValid(clau));
  btnRegistre.disabled = !totValid;
  return totValid;
}

Object.entries(camps).forEach(([clau, camp]) => {
  if (!camp) return;
  const esdeveniment = camp.tagName === "SELECT" ? "change" : "input";
  camp.addEventListener(esdeveniment, () => {
    validarCamp(clau);
    if (clau === "pw1") validarCamp("pw2");
    actualitzarBoto();
  });
});

actualitzarBoto();

if (form && resultat) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const totValid = Object.keys(camps).every((clau) => validarCamp(clau));
    actualitzarBoto();

    if (!totValid) {
      resultat.textContent = "Hi ha errors al formulari. Revisa els camps indicats.";
    } else {
      resultat.textContent = "Formulari vàlid. Registre correcte.";
    }
  });
}
});
