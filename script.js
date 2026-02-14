// Friendship Counter
function updateCounter() {
    const startDate = new Date("July 10, 2025 00:00:00");
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("counter").innerHTML =
        days + " days, " + hours + " hours, " + minutes + " minutes of friendship 🌸";
}

setInterval(updateCounter, 1000);

// Surprise Section
function showSurprise() {
    document.getElementById("surpriseModal").style.display = "flex";

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
}

function closeModal() {
    document.getElementById("surpriseModal").style.display = "none";
}



// Music Toggle
const music = document.getElementById("bgMusic");
const toggle = document.getElementById("musicToggle");

toggle.addEventListener("change", function() {
    if (this.checked) {
        music.play();
    } else {
        music.pause();
    }
});

// Daisy Animation
function createDaisy() {
    const daisy = document.createElement("div");
    daisy.classList.add("daisy");
    daisy.innerHTML = "🌼";
    daisy.style.left = Math.random() * window.innerWidth + "px";
    daisy.style.animationDuration = (3 + Math.random() * 5) + "s";
    document.body.appendChild(daisy);

    setTimeout(() => {
        daisy.remove();
    }, 8000);
}

setInterval(createDaisy, 800);


function scrollTimeline(direction) {
    const container = document.getElementById("timelineContainer");
    const scrollAmount = 300;
    container.scrollLeft += direction * scrollAmount;
}
