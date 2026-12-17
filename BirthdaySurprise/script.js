let enteredPin = "";
const correctPin = "2024";
let pageHistory = [];
let currentPage = "lockScreen";
let sparkleTimer = null;
let celebrationRunning = false;

function showPage(pageId) {
    if (currentPage !== pageId) pageHistory.push(currentPage);
    document.querySelectorAll(".page").forEach(page => page.classList.add("hidden"));
    document.getElementById(pageId).classList.remove("hidden");
    currentPage = pageId;
    window.scrollTo(0, 0);
}

function goBack() {
    if (!pageHistory.length) return;
    const previousPage = pageHistory.pop();
    document.querySelectorAll(".page").forEach(page => page.classList.add("hidden"));
    document.getElementById(previousPage).classList.remove("hidden");
    currentPage = previousPage;
    window.scrollTo(0, 0);
}

function updatePinDisplay() {
    for (let i = 0; i < 4; i++) {
        const box = document.getElementById("pin" + (i + 1));
        if (box) box.textContent = i < enteredPin.length ? "●" : "";
    }
}
function addNumber(number) {
    if (enteredPin.length < 4) {
        enteredPin += number;
        updatePinDisplay();
        document.getElementById("errorMessage").textContent = "";
        buttonTreat();
    }
}
function deleteNumber() { enteredPin = enteredPin.slice(0, -1); updatePinDisplay(); buttonTreat(); }
function clearPin() { enteredPin = ""; updatePinDisplay(); document.getElementById("errorMessage").textContent = ""; buttonTreat(); }
function checkPin() {
    if (enteredPin === correctPin) {
        showPage("giftScreen");
        createSparkles();
        startBirthdayMusic();
    }
    else {
        document.getElementById("errorMessage").textContent = "Oops! Wrong PIN. Try again, bestie! 💗";
        enteredPin = "";
        updatePinDisplay();
        buttonTreat();
    }
}
function buttonTreat() {
    const area = document.getElementById("sparkles");
    if (!area) return;
    const treat = document.createElement("span");
    treat.className = "tap-treat";
    treat.textContent = ["💗", "💕", "🍫", "🍬", "✨"][Math.floor(Math.random() * 5)];
    treat.style.left = (35 + Math.random() * 30) + "%";
    treat.style.top = "55%";
    area.appendChild(treat);
    setTimeout(() => treat.remove(), 1100);
}
function openGift() { showPage("wishScreen"); createSparkles(); }
function blowCandles() {
    const cake = document.getElementById("birthdayCake");
    cake.classList.add("candles-out");
    document.getElementById("wishMessage").textContent = "Your wish is on its way to the universe! May all your dreams come true. 💗";
    createSparkles();
}
function goToBirthdayPhotos() { showPage("birthdayScreen"); createSparkles(); }
function showMemories() { showPage("memoryScreen"); createSparkles(); }
function showChocolateBox() { showPage("chocolateScreen"); createSparkles(); }
function revealChocolate(element, index) {
    const messages = ["You deserve all the sweetness in the world! 🍫", "Distance can't stop me from sending you hugs! 💗", "A little chocolate for my sweetest bestie! 🍬", "Here's a reminder that you are loved! 🧸", "More memories and more laughter are waiting for us! ✨", "Sending you a pocket full of happiness! 💕"];
    if (element.classList.contains("opened")) return;
    element.classList.add("opened");
    element.querySelector(".choco-cover").textContent = "💝";
    element.querySelector(".choco-message").textContent = messages[index];
    buttonTreat();
}
function showLetters() { showPage("lettersScreen"); document.getElementById("letterContent").classList.add("hidden"); createSparkles(); }
function openLetter(type) {
    const title = document.getElementById("letterTitle");
    const message = document.getElementById("letterText");
    const content = document.getElementById("letterContent");
    const letters = {
        miss: ["When You Miss Me 💗", "I wish I could magically appear beside you right now. I miss our conversations, our silly moments and all the little things that make our friendship special. Even though we are in different cities, remember that I'm only a message away. Sending you the biggest virtual hug!"],
        sad: ["When You Feel Sad 🌷", "Take a deep breath, bestie. Not every day has to be perfect. You are stronger than you think, and you deserve beautiful things. Someone far away is always wishing to see you happy. You are never alone."],
        happy: ["When You Are Happy ✨", "I hope your happiness stays forever! I wish I could be there to celebrate every little achievement and laugh with you. Keep smiling and never stop being your wonderful self. Your happiness makes me happy too!"],
        doubt: ["When You Doubt Yourself 🧸", "Please never underestimate yourself. You are capable of doing amazing things. Don't compare your journey with anyone else's. Believe in yourself, take your time and keep moving forward. I'll always be cheering for you!"]
    };
    title.textContent = letters[type][0]; message.textContent = letters[type][1];
    content.classList.remove("hidden"); createSparkles();
    setTimeout(() => content.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
}
function closeLetter() { document.getElementById("letterContent").classList.add("hidden"); }
function showSecretEnvelope() { showPage("envelopeScreen"); createSparkles(); }
function openEnvelope() {
    const envelope = document.getElementById("secretEnvelope");
    envelope.classList.add("envelope-open");
    document.getElementById("secretLetter").classList.remove("hidden");
    createSparkles();
}
function showFinal() { showPage("finalScreen"); createSparkles(); }
function celebrateAgain() {
    if (celebrationRunning) return;
    celebrationRunning = true;
    createSparkles();
    const button = document.querySelector("#finalScreen .main-button");
    button.textContent = "Sending you birthday magic! 🎆💗";
    const area = document.getElementById("sparkles");
    for (let i = 0; i < 24; i++) {
        const firework = document.createElement("span");
        firework.className = "firework";
        firework.textContent = ["🎆", "✨", "💖", "🎇"][i % 4];
        firework.style.left = Math.random() * 95 + "%";
        firework.style.top = (10 + Math.random() * 65) + "%";
        firework.style.animationDelay = Math.random() * 0.8 + "s";
        area.appendChild(firework);
        setTimeout(() => firework.remove(), 2400);
    }
    setTimeout(() => { button.textContent = "One More Birthday Celebration 🎂"; celebrationRunning = false; }, 2800);
}
function createSparkles() {
    const area = document.getElementById("sparkles");
    if (!area) return;
    const symbols = ["✨", "💗", "💕", "⭐", "♡"];
    for (let i = 0; i < 18; i++) {
        const sparkle = document.createElement("span");
        sparkle.className = "sparkle";
        sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.animationDelay = Math.random() * 0.8 + "s";
        sparkle.style.fontSize = (15 + Math.random() * 17) + "px";
        area.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 3500);
    }
}

document.querySelectorAll(".page").forEach(page => {
    if (page.id !== "lockScreen") {
        const backButton = document.createElement("button");
        backButton.innerText = "← Back";
        backButton.className = "back-button";
        backButton.onclick = goBack;
        page.prepend(backButton);
    }
});
updatePinDisplay();
// BACKGROUND MUSIC CONTROLS

const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

function startBirthdayMusic() {
    birthdayMusic.volume = 0.6;

    birthdayMusic.play()
        .then(() => {
            musicButton.textContent = "⏸ Pause Music";
        })
        .catch(error => {
            console.log("Music playback blocked:", error);
            musicButton.textContent = "▶ Play Music";
        });
}

function toggleMusic() {
    if (birthdayMusic.paused) {
        birthdayMusic.play()
            .then(() => {
                musicButton.textContent = "⏸ Pause Music";
            })
            .catch(error => console.log(error));
    } else {
        birthdayMusic.pause();
        musicButton.textContent = "▶ Resume Music";
    }
}