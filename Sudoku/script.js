let container = document.querySelector(".container");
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

for(let i = 0; i < 9; i++)
{
    for(let j = 0; j < 9; j++)
    {
        let box = document.createElement("div");
            box.classList.add("box");
            box.dataset.row = i;
            box.dataset.col = j;

      if(i === 0) {
        box.style.borderTop = "none";
      }

      if(j === 0) {
        box.style.borderLeft = "none";
      }
      
      if(i === 2 || i === 5)
        {
              box.classList.add("border-bottom");
        }

      if(j === 2 || j == 5)
      {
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
      if(box.classList.contains("fixed")) return;

      if (selectedBox !== null) {
        selectedBox.classList.remove("selected");
      }
      box.classList.add("selected");
      selectedBox = box;
    });
  }
}
    document.addEventListener("keydown", (e) => { 
      if(selectedBox === null) return;

      if (selectedBox.classList.contains("fixed")) return;

      const textspan = selectedBox.querySelector(".boxtext");
      if(!textspan) return;

      if (e.key >= "1" && e.key <= "9") {
        textspan.textContent = e.key;
      } else if (e.key === "Backspace" || e.key === "Delete") {
        textspan.textContent = "";
      }
    });
 