const modeChangeBtn = document.querySelector(".modeBtn");
const container = document.querySelector("body");

modeChangeBtn.onclick = () => {
  container.classList.toggle("dark");
  modeChangeBtn.classList.toggle("whiteBtn");
};
