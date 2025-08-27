const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");
const toggleBtn = document.querySelector(".toggle-btn");
const body = document.querySelector("body");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      display.value = "";
    } 
    else if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } 
    else if (value === "+/-") {
      if (display.value) {
        display.value = String(-1 * parseFloat(display.value));
      }
    }
    else {
      display.value += value;
    }
  });
});

// 🌙 Toggle Dark/Light Mode
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  toggleBtn.textContent = body.classList.contains("light") ? "☀️" : "🌙";
});
