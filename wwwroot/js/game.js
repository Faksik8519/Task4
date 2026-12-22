const userImg = document.getElementById("user-img"); 
const compImg = document.getElementById("comp-img");
const select = document.getElementById("move-select");
const hmac = document.getElementById("hmac");
const key = document.getElementById("key");
const playBtn = document.getElementById("play");
const verifyBtn = document.getElementById("verify");
const result = document.getElementById("result");
const verifyRes = document.getElementById("verify-result");
const emoji = { "Rock": "🪨", "Scissors": "✂️", "Paper": "📄", "Lizard": "🦎", "Spock": "🖖", "Fire": "🔥", "Water": "💧", "Air": "🌬️", "Sponge": "🧽", "Wood": "🪵", "Lightning": "⚡", "Bucket": "🪣", "Tree": "🌲", "Wolf": "🐺", "Dragon": "🐉" };
let currentRoundId = null;
let currentHmac = null;
let currentKey = null;
let currentComputerMove = null;
let currentMoves = null;  
let state = "idle";

renderMoves();

playBtn.addEventListener("click", async () => {
    if (state === "idle" || state === "finished") {
        await startRound();
    } else {
        if (state === "started")
            await finishRound(select.value);
    }
});

verifyBtn.addEventListener("click", async () => {
    await verify();
});

function getMoveList() {
    const raw = localStorage.getItem("moves");
    const movesList = raw ? JSON.parse(raw) : ["Rock", "Scissors", "Paper"];
    if (!raw) localStorage.setItem("moves", JSON.stringify(movesList));
    return movesList;
}

async function startRound() {
    verifyRes.textContent = "";
    userImg.textContent = "❔";
    compImg.textContent = "❔";
    hmac.textContent = "";
    key.textContent = "";
    verifyBtn.disabled = true;
    playBtn.disabled = true;
    const movesList = getMoveList();


    const response = await fetch("/api/start", {
        method: "POST", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ moves: movesList })
    });

    const data = await response.json();


    if (response.ok) {
        currentRoundId = data.roundId;
        currentHmac = data.hmac;
        hmac.textContent = data.hmac;
        state = "started";
        playBtn.textContent = "Finish Round";
        playBtn.disabled = false;
        select.disabled = false;
    }
}

async function finishRound(move) {
    select.disabled = true;
    const movesList = getMoveList();
    const response = await fetch("/api/finish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            roundId: currentRoundId,
            playerMove: move,
            moves: getMoveList()
        })
    });

    const data = await response.json();
    if (response.ok) {
        currentKey = data.key;
        key.textContent = data.key;
        currentComputerMove = data.computerMove;
        playBtn.disabled = false;

        if (data.result === 1) result.textContent = "YOU WIN";
        if (data.result === 0) result.textContent = "DRAW";
        if (data.result === -1) result.textContent = "YOU LOSE";

        verifyBtn.disabled = false;
        state = "finished";
        playBtn.textContent = "Play again";
    }
    else {
        result.textContent = "Warning response - " + await response.text();
        playBtn.disabled = false;
    }
    userImg.textContent = emojiFor(move);
    compImg.textContent = emojiFor(data.computerMove);

}

async function verify() {
    const response = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            move : currentComputerMove,
            key : currentKey,
            hmac : currentHmac
        })
    });

    const data = await response.json();
    if (response.ok) {
        verifyRes.textContent = data.valid ? "Valid matching" : "Invalid matching";
    }
    else {
        verifyRes.textContent = "Verify error - " + await response.text();
    }
}

function renderMoves() {
    select.innerHTML = "";
    const movesList = getMoveList();
    movesList.forEach(function (move) {
        const opt = document.createElement("option");
        opt.value = move;
        opt.textContent = move;
        select.appendChild(opt);
    });
    select.disabled = true;
}

function emojiFor(move) {
    return emoji[move] || move;
}
