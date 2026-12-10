const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");
const bgBtn = document.getElementById("bgBtn");

welcomeBtn.addEventListener("click", function () {
  welcomeMsg.textContent = "مرحبا بكم في موقعي!";
});

const bgColors = ["#f4f6f9", "#fef9c3", "#dcfce7", "#f3e8ff"];
let colorIndex = 0;

bgBtn.addEventListener("click", function () {
  colorIndex = (colorIndex + 1) % bgColors.length;
  document.body.style.backgroundColor = bgColors[colorIndex];
});
