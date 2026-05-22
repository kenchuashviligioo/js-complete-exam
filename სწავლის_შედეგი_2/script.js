const mainbutton = document.getElementById("button");
const message = document.getElementById("maintext");

let age1 = 19;
let age2 = 19;

if (age1 > age2) {
  console.log("age1 მეტია");
} else if (age2 > age1) {
  console.log("age2 მეტია");
} else {
  console.log("age1 ტოლია age2 ის");
}

for (let i = 1; i < 30; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

const btn = document.querySelector(".showbtn");
const hiddenmessage = document.querySelector(".hidden");

btn.addEventListener("click", () => {
  hiddenmessage.classList.toggle("hidden");
});

const span = document.querySelector("span");
document.querySelector("#in").addEventListener("input", (e) => {
  span.textContent = e.target.value;
});
