// 1 davaleba

const day = new Date();

console.log(
  day.toLocaleDateString("en-US", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  })
);

// 2 davaleba
let name = "ilarion";
let result = name.toUpperCase();

console.log(result);

// 3 davaleba
const savebtn = document.getElementById("savebutton");
const forma = document.getElementById("form");

forma.addEventListener("submit", () => {
  const localstoragetext = document.getElementById("localstorage").value;

  window.localStorage.setItem("savetext", localstoragetext);
});

// 4 davaleba
const alertbtn = document.getElementById("alertbtn");

alertbtn.addEventListener("click", () => {
  alert("Hello JavaScript");
});

let count = 1;
const timer = setInterval(() => {
  console.log(count);
  if (count >= 10) {
    clearInterval(timer);
  }
  count++;
}, 1000);
