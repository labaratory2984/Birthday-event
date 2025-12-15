const name = "Ulbolsin";
const result = document.getElementById("result");
const countdownEl = document.getElementById("countdown");
const titleEl = document.querySelector(".title");

let count = 3;

// Countdown
const timer = setInterval(() => {
  count--;
  countdownEl.textContent = count;

  if (count === 0) {
    clearInterval(timer);
    countdownEl.style.display = "none";
    titleEl.textContent = "🎉 Tug‘ilgan kun bilan! 🎉";

    showGreeting();
    startConfetti();
  }
}, 1000);

// Greeting
function showGreeting() {
  result.innerHTML =
    "🎂 Hurmatli <b>" +
    name +
    "</b>, tug‘ilgan kuning bilan! 🎉<br>" +
    "Senga sog‘lik, baxt va omad tilayman!";
  result.style.opacity = 1;
}

// Continuous confetti
function startConfetti() {
  setInterval(() => {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti-piece");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = [
      "gold",
      "hotpink",
      "cyan",
      "lime",
      "orange",
    ][Math.floor(Math.random() * 5)];
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }, 200);
}
