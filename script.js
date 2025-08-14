const btnArriba = document.getElementById("btnArriba");

window.addEventListener("scroll", () => {
  if (document.documentElement.scrollTop > 100) {
    btnArriba.style.display = "inline-block";
  } else {
    btnArriba.style.display = "none";
  }
});

btnArriba.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

const btnModoOscuro = document.getElementById("modoOscuroBtn");

// Revisar si el usuario ya tenía un tema guardado
if (localStorage.getItem("tema") === "oscuro") {
  document.body.classList.add("oscuro");
  btnModoOscuro.textContent = "☀ Modo claro";
}

btnModoOscuro.addEventListener("click", () => {
  document.body.classList.toggle("oscuro");

  if (document.body.classList.contains("oscuro")) {
    btnModoOscuro.textContent = "☀ Modo claro";
    localStorage.setItem("tema", "oscuro");
  } else {
    btnModoOscuro.textContent = "🌙 Modo oscuro";
    localStorage.setItem("tema", "claro");
  }
});



