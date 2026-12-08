let container = document.querySelector(".container");
const statusMsg = document.querySelector("#status-msg");
let selectedBox = null;

const initialBoard = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

for (let i = 0; i < 9; i++) {
  for (let j = 0; j < 9; j++) {
    let box = document.createElement("div");
    box.classList.add("box");
    box.dataset.row = i;
    box.dataset.col = j;

    if (i === 0) {
      box.style.borderTop = "none";
    }

    if (j === 0) {
      box.style.borderLeft = "none";
    }

    if (i === 2 || i === 5) {
      box.classList.add("border-bottom");
    }

    if (j === 2 || j == 5) {
      box.classList.add("border-right");
    }

    let span = document.createElement("span");
    span.classList.add("boxtext");

    let val = initialBoard[i][j];

    if (val !== 0) {
      span.textContent = val;
      box.classList.add("fixed");
    }

    box.appendChild(span);
    container.appendChild(box);

    box.addEventListener("click", () => {
      if (box.classList.contains("fixed")) return;

      if (selectedBox !== null) {
        selectedBox.classList.remove("selected");
      }
      box.classList.add("selected");
      selectedBox = box;
    });
  }
}
document.addEventListener("keydown", (e) => {
  if (selectedBox === null) return;

  if (selectedBox.classList.contains("fixed")) return;

  if (
    e.key === "ArrowUp" ||
    e.key === "ArrowDown" ||
    e.key === "ArrowLeft" ||
    e.key === "ArrowRight"
  ) {
    e.preventDefault();
    if (e.key === "ArrowUp") moveSelection(-1, 0);
    if (e.key === "ArrowDown") moveSelection(1, 0);
    if (e.key === "ArrowLeft") moveSelection(0, -1);
    if (e.key === "ArrowRight") moveSelection(0, 1);
    return;
  }
  const textspan = selectedBox.querySelector(".boxtext");
  if (!textspan) return;

  if (e.key >= "1" && e.key <= "9") {
    textspan.textContent = e.key;

    const row = Number(selectedBox.dataset.row);
    const col = Number(selectedBox.dataset.col);
    const val = e.key;

    const conflict = hasRowConflict(row, col, val) || hasColConflict(row, col, val) || hasBoxConflict(row, col, val);
    selectedBox.classList.toggle("invalid", conflict);
  } else if (e.key === "Backspace" || e.key === "Delete") {
    textspan.textContent = "";
    selectedBox.classList.remove("invalid");
  } else {
    return;
  }
  validateBoard();
  checkWin();
});

function hasRowConflict(row, col, val) {
  for (let cIndex = 0; cIndex < 9; cIndex++) {
    if (cIndex === col) continue;

    const cell = container.querySelector(`.box[data-row="${row}"][data-col="${cIndex}"]`);
    const existingVal = cell.querySelector(".boxtext").textContent.trim();

    if (existingVal === val) {
      return true;
    }
  }
  return false;
}

function hasColConflict(row, col, val) {
  for (let cIndex = 0; cIndex < 9; cIndex++) {
    if (cIndex === row) continue;

    const cell = container.querySelector(`.box[data-col="${col}"][data-row="${cIndex}"]`);
    const existingVal = cell.querySelector(".boxtext").textContent.trim();

    if (existingVal === val) {
      return true;
    }
  }
  return false;
}



function hasBoxConflict(row, col, val) {
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      if (r === row && c === col) continue;

      const cell = container.querySelector(`.box[data-row="${r}"][data-col="${c}"]`)
      const existingVal = cell.querySelector(".boxtext").textContent.trim();

      if (existingVal === val) {
        return true;
      }
    }
  }
  return false;
}


function validateBoard() {
  const boxes = container.querySelectorAll(".box");

  boxes.forEach((box) => {
    const textSpan = box.querySelector(".boxtext");
    const val = textSpan ? textSpan.textContent.trim() : "";

    if (val === "") {
      box.classList.remove("invalid");
      return;
    }

    const row = Number(box.dataset.row);
    const col = Number(box.dataset.col);
    const conflict =
      hasRowConflict(row, col, val) ||
      hasColConflict(row, col, val) ||
      hasBoxConflict(row, col, val);

    box.classList.toggle("invalid", conflict);
  });
}


function checkWin() {
  const boxes = container.querySelectorAll(".box");


  for (const box of boxes) {
    const textSpan = box.querySelector(".boxtext");
    const val = textSpan ? textSpan.textContent.trim() : "";

    if (val === "" || box.classList.contains("invalid")) {
      return false;
    }
  }
  if (statusMsg) {
    statusMsg.textContent = "You solved the sudoku!";
  }
  return true;

}

const resetBtn = document.querySelector("#reset-btn");
if (resetBtn) {
  resetBtn.addEventListener("click", resetBoard);
}

function resetBoard() {
  const boxes = container.querySelectorAll(".box");

  statusMsg.textContent = "";
  boxes.forEach((box) => {
    box.classList.remove("invalid", "selected");


    if (!box.classList.contains("fixed")) {
      const textSpan = box.querySelector(".boxtext");
      if (textSpan) {
        textSpan.textContent = "";
      }
    }
    selectedBox = null;
  });

  selectedBox = null;
}

function moveSelection(dRow, dCol) {
  if (!selectedBox) return;

  let row = Number(selectedBox.dataset.row) + dRow;
  let col = Number(selectedBox.dataset.col) + dCol;

  while (row >= 0 && row < 9 && col >= 0 && col < 9) {
    const nextBox = container.querySelector(`.box[data-row="${row}"][data-col="${col}"]`);

    if (nextBox && !nextBox.classList.contains("fixed")) {
      selectedBox.classList.remove("selected");
      nextBox.classList.add("selected");
      selectedBox = nextBox;
      return;
    }
    row += dRow;
    col += dCol;
  }
}
