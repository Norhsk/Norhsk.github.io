// Creamos los pétalos del girasol con JavaScript.
const petalsContainer = document.getElementById("petals");

for (let i = 0; i < 20; i++) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.transform = `rotate(${i * 18}deg)`;
  petalsContainer.appendChild(petal);
}

// Al tocar el mensaje, vuelve a comenzar la animación.
const dedication = document.querySelector(".dedication");
dedication.style.cursor = "pointer";

dedication.addEventListener("click", () => {
  const sunflower = document.querySelector(".sunflower");
  sunflower.classList.remove("replay");
  void sunflower.offsetWidth;
  sunflower.classList.add("replay");

  // Reiniciamos las animaciones de sus partes.
  document.querySelector(".stem").style.animation = "none";
  document.querySelector(".petals").style.animation = "none";
  document.querySelector(".flower-center").style.animation = "none";
  document.querySelectorAll(".leaf").forEach(leaf => {
    leaf.style.animation = "none";
  });

  void sunflower.offsetWidth;

  document.querySelector(".stem").style.animation = "";
  document.querySelector(".petals").style.animation = "";
  document.querySelector(".flower-center").style.animation = "";
  document.querySelectorAll(".leaf").forEach(leaf => {
    leaf.style.animation = "";
  });
});
