function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

let map = document.querySelector(".vasya");

let wantX = rand(1, map.offsetWidth);
let wantY = rand(1, map.offsetHeight);

console.log("Скарб:", wantX, wantY);

map.addEventListener("click", (item) => {
  let takeX = item.offsetX;
  let takeY = item.offsetY;
  console.log("Координати кліку: " + takeX + " " + takeY)
  let range = 30;
  if (takeX > wantX - range && takeX < wantX + range && takeY > wantY - range && takeY < wantY + range) {
    alert("Вітаю, ви знайшли скарб!");
  } else {
    let sad = document.createElement("div");
    sad.classList.add("gulay");
    sad.style.left = takeX + "px";
    sad.style.top = takeY + "px";
    map.appendChild(sad);
  }
});