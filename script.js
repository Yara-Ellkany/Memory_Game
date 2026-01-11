const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restart");

const images = [
    "2.jpg",
    "3.jpg",
    "balloon.png",
    "bird.jpg",
    "cat.jpg",
    "on.png",
    "jerry.png",
    "Tom.png"
];



let flippedCards = [];
let lockBoard = false;
let matchedCount = 0;

function startGame() {
    gameBoard.innerHTML = "";
    flippedCards = [];
    lockBoard = false;
    matchedCount = 0;

    const shuffledImages = [...images, ...images].sort(() => 0.5 - Math.random());

    shuffledImages.forEach(img => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">?</div>
                <div class="card-back"><img src="${img}" /></div>
            </div>
        `;
        card.addEventListener("click", () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains("flipped")) return;

    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        lockBoard = true;
        setTimeout(checkMatch, 1000);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const img1 = card1.querySelector(".card-back img").src;
    const img2 = card2.querySelector(".card-back img").src;

    if (img1 === img2) {
        matchedCount += 2;
        if (matchedCount === images.length * 2) {
            setTimeout(() => alert("🎉 مبروك! لقد انتهيت من اللعبة! 🎉"), 500);
        }
    } else {
        card1.classList.remove("flipped");
        card2.classList.remove("flipped");
    }

    flippedCards = [];
    lockBoard = false;
}

restartBtn.addEventListener("click", startGame);

startGame();
