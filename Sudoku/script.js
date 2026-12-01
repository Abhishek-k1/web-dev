let container = document.querySelector(".container");
let selectedBox = null;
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
    box.appendChild(span);
    container.appendChild(box);


    box.addEventListener("click", () => {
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

      const textspan = selectedBox.querySelector(".boxtext");
      if(!textspan) return;

      if (e.key >= "1" && e.key <= "9") {
        textspan.textContent = e.key;
      } else if (e.key === "Backspace" || e.key === "Delete") {
        textspan.textContent = "";
      }
    });
 