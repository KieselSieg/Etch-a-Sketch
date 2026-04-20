const container = document.createElement("div");
container.classList.add('grid-container')
const butao = document.createElement("button")
butao.textContent = "Grid change"
butao.addEventListener("click", () => ask())
document.body.appendChild(butao)

let ray = [];

function newGridCreator(kak) {
    trailing(kak)
}

function trailing(entr = 16) {
    for (let x = 0; x < (entr*entr); x++){
        ray.push(document.createElement("div"));
        ray[x].classList.add('grid-item');
        ray[x].style.setProperty("flex", `1 1 ${(1/entr)*100}%`)
        ray[x].addEventListener('mouseenter', (e) => {e.target.classList.add('grid-item-hovered')});
        container.appendChild(ray[x]);
    }
}

trailing();


function ask() {
    let user_no = Number(prompt("Type the number of squares per side of the new grid: "))
    ray = [];
    container.replaceChildren();
    newGridCreator(user_no)
}



document.body.appendChild(container)