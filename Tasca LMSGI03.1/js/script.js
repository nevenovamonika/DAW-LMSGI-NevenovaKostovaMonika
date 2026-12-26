//2.1-TÍTOL DINÀMIC
document.addEventListener("DOMContentLoaded", () => {
  const subtitol = document.getElementById("subtitol");
  if (subtitol) {
    subtitol.textContent = "Pràctica JS - DOM";


//2.2-GESTIÓ DE LLISTA
const llista = document.getElementById("llista-dom");
const accionsLlista = document.querySelector("#ex-llista .accions);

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
});
