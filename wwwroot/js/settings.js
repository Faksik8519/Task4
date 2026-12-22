const movesListEl = document.getElementById("moves-list");
const errorEl = document.getElementById("error");
const niceNames = ["Osiris", "Fire", "Borg", "Water", "Air", "Sponge", "Wood", "Lightning", "Bucket", "Tree", "Wolf", "Dragon", "Lizard", "Spock", "Phoenix", "Titan", "Nova", "Echo", "Vortex", "Storm"];

let movesList = getMoveList();

function getMoveList() {
    const raw = localStorage.getItem("moves");
    const list = raw ? JSON.parse(raw) : ["Rock", "Scissors", "Paper"];
    if (!raw) localStorage.setItem("moves", JSON.stringify(list));
    return list;
}

function renderMoves() {
    movesListEl.innerHTML = "";
    movesList.forEach((move, index) => {
        const item = document.createElement("div");
        item.className = "list-group-item d-flex justify-content-between align-items-center";
        item.draggable = true;

        const span = document.createElement("span");
        span.textContent = move;

        const del = document.createElement("button");
        del.className = "btn btn-sm btn-danger";
        del.textContent = "Delete";
        del.addEventListener("click", () => {
            if (movesList.length <= 3) {
                errorEl.textContent = "At least 3 moves required";
                return;
            }
            movesList.splice(index, 1);
            renderMoves();
            errorEl.textContent = "";
        });

        item.appendChild(span);
        item.appendChild(del);
        movesListEl.appendChild(item);
    });
}

renderMoves();

new Sortable(movesListEl, {
    animation: 150,
    onEnd: (evt) => {
        const [moved] = movesList.splice(evt.oldIndex, 1);
        movesList.splice(evt.newIndex, 0, moved);
    }
});

document.getElementById("add-move").addEventListener("click", () => {
    const available = niceNames.filter(n => !movesList.includes(n));
    const name = available.length ? available[Math.floor(Math.random() * available.length)] : "Move" + movesList.length;
    movesList.push(name);
    renderMoves();
    errorEl.textContent = "";
});

document.getElementById("save").addEventListener("click", () => {
    if (movesList.length < 3 || movesList.length % 2 === 0) {
        errorEl.textContent = "Number of moves must be odd and at least 3";
        return;
    }
    localStorage.setItem("moves", JSON.stringify(movesList));
    window.location.href = "/Game/Index";
});