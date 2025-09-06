const container = document.querySelector(".container");
const sizeBtn = document.querySelector(".size-btn");
const SIZE = 16;

sizeBtn.addEventListener("click", () => {
  let size = +prompt("Enter the grid size:") || 1;
  render(size);
});

function random(val) {
  return Math.round(Math.random() * val);
}

function addBg(e) {
  let darken = +e.target.getAttribute("data-darken") || 10;
  e.target.style.background = `rgb(${random(255)},${random(255)},${random(
    255
  )}, ${darken}%)`;
  if (darken < 100) {
    e.target.setAttribute("data-darken", `${darken + 10}`);
  }
}

function removeBg(e) {
  e.target.style.background = `rgb(255,255,255)`;
}

function render(size) {
  if (size > 100) return alert("Exceeded limit");
  container.innerHTML = "";
  for (let i = 0; i < size; i++) {
    let column = document.createElement("div");
    for (let j = 0; j < size; j++) {
      let row = document.createElement("div");
      row.addEventListener("mouseenter", addBg);
      row.addEventListener("touchstart", addBg);
      column.appendChild(row);
    }
    container.appendChild(column);
  }
}

let squares = 0;
let show = setInterval(() => {
  render(squares);
  if (squares > 16) {
      clearInterval(show);
  } else {
      squares++;
  }
}, 10);
