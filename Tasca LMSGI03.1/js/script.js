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
});
