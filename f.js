// ==========================
// ELEMENTS
// ==========================
const terminal = document.getElementById("terminal");
const bar = document.getElementById("bar");
const status = document.getElementById("status");
const ipEl = document.getElementById("ip");
const timeEl = document.getElementById("time");
const deviceEl = document.getElementById("device");
const startBtn = document.getElementById("startBtn");
const loader = document.getElementById("loader");
const final = document.getElementById("final");
const body = document.body;

// ==========================
// PREVENT EXIT
// ==========================
let running = false;

window.onbeforeunload = function () {
    if (running) return "System is running!";
};

// ==========================
// FULLSCREEN LOCK
// ==========================
function goFullScreen() {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
}

// ==========================
// VOICE
// ==========================
function speak(text) {
    const msg = new SpeechSynthesisUtterance(text);
    msg.rate = 0.9;
    msg.pitch = 0.5;
    msg.volume = 2;
    speechSynthesis.speak(msg);
}

// ==========================
// VIBRATION
// ==========================
function vibrate(pattern = [80]) {
    if (navigator.vibrate) navigator.vibrate(pattern);
}

// ==========================
// TIME
// ==========================
setInterval(() => {
    const now = new Date();
    timeEl.innerText = now.toLocaleTimeString();
}, 1000);

// ==========================
// DEVICE INFO
// ==========================
function detectDevice() {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) return "Android";
    if (/iPhone/i.test(ua)) return "iPhone";
    return "Desktop";
}
deviceEl.innerText = "Device: " + detectDevice();

// ==========================
// FAKE IP
// ==========================
// function generateIP() {
//     return `${rand(10,255)}.${rand(0,255)}.${rand(0,255)}.${rand(0,255)}`;
// }
// function rand(min, max) {
//     return Math.floor(Math.random() * (max - min) + min);
// }

// ==========================
// TYPING EFFECT
// ==========================
function typeText(text, speed = 50) {
    return new Promise(resolve => {
        let i = 0;
        function typing() {
            if (i < text.length) {
                terminal.innerHTML += text.charAt(i);
                vibrate(5);
                i++;
                setTimeout(typing, speed);
            } else {
                terminal.innerHTML += "\n";
                resolve();
            }
        }
        typing();
    });
}

// ==========================
// PASSWORD CRACK
// ==========================
async function crackPasswords() {
    const list = ["admin123", "root", "pass@123", "letmein", "hunter2", "secureKey"];
    for (let p of list) {
        await typeText("> Trying: " + p, 15);
    }
    await typeText("✔ PASSWORD CRACKED");
    speak("Password cracked");
}

// ==========================
// PROGRESS BAR
// ==========================
function loadProgress() {
    return new Promise(resolve => {
        let p = 0;
        function load() {
            bar.style.width = p + "%";
            status.innerText = p + "%";

            if (p % 15 === 0) vibrate([50, 50, 100]);

            if (p < 100) {
                p++;
                setTimeout(load, 100);
            } else {
                resolve();
            }
        load.style.display = "none";
        }
        load();
    });
}

// ==========================
// EFFECTS
// ==========================
function startEffects() {
    setInterval(() => body.classList.toggle("glitch"), 200);
    setInterval(() => body.classList.toggle("flicker"), 300);
}

// ==========================
// MAIN SEQUENCE
// ==========================
async function startSystem() {
    running = true;
    startBtn.style.display = "none";

    // SHOW LOADER
    loader.style.display = "flex";

    // fake delay (loader visible)
    await new Promise(resolve => setTimeout(resolve, 4000));

    // HIDE LOADER
    loader.style.display = "none";

    // CONTINUE ORIGINAL CODE
    goFullScreen();
    startEffects();

    speak("Initializing secure node");
    vibrate([200, 100, 200]);

    setInterval(() => {
        ipEl.innerText = "IP: " + generateIP();
    }, 1500);

    await typeText("Initializing secure node...");
    await typeText("Connecting to remote server...");
    await typeText("Establishing encrypted tunnel...");
    await typeText("Bypassing firewall...");
    await typeText("Injecting exploit...");
    await typeText("Access granted ✔");

    speak("Access granted");
    speak("whatsapp chat and photo's copy");
    speak("Facebook chat and photo's copy");
    speak("Email password cracked, Email Access granted");
    speak("Bank details, pin number, account number copy");
    speak("All photo's copied");
    speak("All data sending to Dark web and Tor browsers");
    await crackPasswords();

    await typeText("Tracking location...");
    await typeText("Downloading data packets...");
    await typeText("Injecting surveillance module...");
    await typeText("System takeover in progress...");

    speak("System under control");
    speak("Good bye");
    speak("it's just a frank Don't worrie your system and all privet detailes are safe");
    speak("If you like it then share with your friend");
    speak("just press back or home option to exit from it");
    speak("If you access from desktop then press ESC button on key board");

    await loadProgress();

    await typeText(">>> SYSTEM FULLY CONTROLLED <<<");


    running = false;
    window.onbeforeunload = null;

    final.style.display = "block";
}
// ==========================
// START BUTTON
// ==========================
startBtn.addEventListener("click", startSystem);
