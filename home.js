// PAGE SWITCH
function goTo(pageId) {
    let pages = document.querySelectorAll(".page");
    pages.forEach(p => p.classList.remove("active"));

    document.getElementById(pageId).classList.add("active");

    if (pageId === "page3") startTyping();
    if (pageId === "page4") startFireworks();
}

// LOGIN
function enterSite() {
    
    document.getElementById("userName").innerText = "Welcome, " + name;
    document.getElementById("bgMusic").play();

    goTo("page1");
}

// CAKE / VIDEO
function showCake() {
    document.getElementById("cake").style.display = "block";
    document.getElementById("video").style.display = "none";
}

function showVideo() {
    document.getElementById("video").style.display = "block";
    document.getElementById("cake").style.display = "none";
}

// TYPING EFFECT
const message = `hello dummy, sis actually 😂...
anyways you are the greatest and kindest person i have ever known.

you make me mad but also make me laugh.
you will achieve your dream whether soon or later.

HAPPY BIRTHDAY PARTNER 💐`;

let i = 0;

function startTyping() {
    let text = document.getElementById("typingText");
    text.innerHTML = "";
    i = 0;

    function type() {
        if (i < message.length) {
            text.innerHTML += message.charAt(i);
            i++;
            setTimeout(type, 40);
        } else {
            document.getElementById("voiceMsg").play();
        }
    }

    type();
}

// SAVE FEELING
function saveFeeling() {
    let feeling = document.getElementById("feelingInput").value;
    alert("He feels: " + feeling + " ❤️");
}

// LOGOUT
function logout() {
    location.reload();
}

// FIREWORKS
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function startFireworks() {
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            dx: (Math.random() - 0.5) * 10,
            dy: (Math.random() - 0.5) * 10,
            life: 100
        });
    }
    animate();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        ctx.fillStyle = "gold";
        ctx.fillRect(p.x, p.y, 3, 3);

        if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animate);
}