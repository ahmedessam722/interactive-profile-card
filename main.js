let iUpDown = document.getElementById("icon_up_down");
let rotateDown = document.getElementById("rotate_down");
let content = document.querySelector(".content");

iUpDown.addEventListener("click", () => {
  content.classList.toggle("up_down");
  rotateDown.classList.toggle("down");
});

let like = document.getElementById("like");
let count_like = document.querySelector(".count1");
let likes = false;
let count = 0;
let colorA = "#020024";
let colorB = "#1308eaff";


like.addEventListener("click", () => {
  if (likes) {
    likes = false;
    count--;
    like.style.color = colorA;
    count_like.style.color = colorA
  } else {
    likes = true;
    count++;
    like.style.color = colorB;
    count_like.style.color = colorB;
  }
  count_like.innerText = count;
});
