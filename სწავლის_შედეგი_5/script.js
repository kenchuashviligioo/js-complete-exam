// 1 davaleba

const mainheading = document.getElementById("heading");
const mainparagraph = document.getElementById("paragraph");

console.log(mainheading);
console.log(mainparagraph);

// 2 davaleba
mainheading.style.color = "red";
mainparagraph.style.background = "pink";
mainheading.style.fontSize = "30px";
mainparagraph.classList.add("axaliklasi");

// 3 davaleba
const newparagraph = document.createElement("p");
newparagraph.textContent = "ტექსტი";
document.getElementById("container").appendChild(newparagraph);

// 4 davaleba
const inputi = document.getElementById("input");

inputi.addEventListener("focus", () => {
  console.log("ივენთში მოხდა focus");
});
inputi.addEventListener("blur", () => {
  console.log("ივენთში მოხდა blur");
});
inputi.addEventListener("change", () => {
  console.log("ივენთში მოხდა change");
});
inputi.addEventListener("click", () => {
  console.log("ივენთში მოხდა click");
});
