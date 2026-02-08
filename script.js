const size = 10;
const minesCount = 15;

let board = [];
let revealed = 0;
let mode = "dig";

function startGame() {
    show("game");
    createBoard();
}

function goToMessage() {
    show("message");
}

function show(id) {
    document.querySelectorAll("section").forEach(s => s.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

function setMode(newMode) {
    mode = newMode;
    document.getElementById("digBtn").classList.toggle("active", mode === "dig");
    document.getElementById("flagBtn").classList.toggle("active", mode === "flag");
}

function createBoard() {
    const boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";
    board = [];
    revealed = 0;

    for (let x = 0; x < size; x++) {
        board[x] = [];
        for (let y = 0; y < size; y++) {
            board[x][y] = { mine: false, revealed: false, flag: false, count: 0 };
        }
    }

    let placed = 0;
    while (placed < minesCount) {
        let x = Math.floor(Math.random() * size);
        let y = Math.floor(Math.random() * size);
        if (!board[x][y].mine) {
            board[x][y].mine = true;
            placed++;
        }
    }

    for (let x = 0; x < size; x++) {
        for (let y = 0; y < size; y++) {
            if (!board[x][y].mine) {
                board[x][y].count = countMines(x, y);
            }
        }
    }

    for (let x = 0; x < size; x++) {
        for (let y = 0; y < size; y++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            cell.onclick = () => handleClick(x, y);
            boardDiv.appendChild(cell);
            board[x][y].el = cell;
        }
    }
}

function countMines(x, y) {
    let c = 0;
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            let nx = x + dx, ny = y + dy;
            if (nx >= 0 && ny >= 0 && nx < size && ny < size) {
                if (board[nx][ny].mine) c++;
            }
        }
    }
    return c;
}

function handleClick(x, y) {
    const cell = board[x][y];

    if (mode === "flag" && !cell.revealed) {
        cell.flag = !cell.flag;
        cell.el.textContent = cell.flag ? "🚩" : "";
        cell.el.classList.toggle("flag", cell.flag);
        return;
    }

    if (mode === "dig") reveal(x, y);
}

function reveal(x, y) {
    const cell = board[x][y];
    if (cell.revealed || cell.flag) return;

    cell.revealed = true;
    cell.el.classList.add("revealed");

    if (cell.mine) {
        cell.el.textContent = "💣";
        cell.el.classList.add("mine");
        setTimeout(() => location.reload(), 1200);
        return;
    }

    revealed++;

    if (cell.count > 0) {
        cell.el.textContent = cell.count;
        cell.el.style.color = getColor(cell.count);
    } else {
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                let nx = x + dx, ny = y + dy;
                if (nx >= 0 && ny >= 0 && nx < size && ny < size) {
                    reveal(nx, ny);
                }
            }
        }
    }

    if (revealed === size * size - minesCount) {
        setTimeout(() => show("win"), 600);
    }
}

function getColor(n) {
    return ["", "#1e88e5", "#388e3c", "#f57c00", "#d32f2f"][n] || "#7b1fa2";
}
