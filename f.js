const terminal = document.getElementById("terminal");
const bar = document.getElementById("bar");
const statusText = document.getElementById("status");

const ipText = document.getElementById("ip");
const timeText = document.getElementById("time");
const deviceText = document.getElementById("device");

let percent = 0;
let finished = false;

/* Start */
window.onload = () => {
    updateTopBar();
    typeLines();
    randomLogs();
    bindQuickExit();
    ambientBeep();
};

/* Top bar */
function updateTopBar() {
    setInterval(() => {
        ipText.innerText =
            "IP: " + rand(100,255)+"."+rand(0,255)+"."+rand(0,255)+"."+rand(0,255);
        timeText.innerText = new Date().toLocaleTimeString();
        deviceText.innerText = navigator.platform || "device";
    }, 2000);
}

/* Random */
function rand(min,max){
    return Math.floor(Math.random()*(max-min)+min);
}

/* Logs (sci-fi themed) */
const lines = [
"[INIT] Mission control boot sequence...",
"[NODE] Quantum relay engaged",
"[CRYPTO] Secure handshake verified",
"[SCAN] Running integrity diagnostics...",
"[AI] Predictive model calibration...",
"[INDEX] Star chart indexing...",
"[INDEX] Communication logs simulation...",
"[WARN] Elevated cosmic activity detected",
"[UPLOAD] Preparing test payload..."
];

const extraLogs = [
"[AI] Heuristic model updating...",
"[SYNC] Signal stream stabilized",
"[TRACE] Non-identifying telemetry only",
"[SEC] Sandbox isolation active",
"[PROC] Background tasks queued",
"[NET] Throughput optimized...",
"[ENGINE] Thruster calibration check...",
"[SENSOR] Deep space scan in progress...",
"[COMM] Uplink channel verified..."
];

/* Typing */
function typeLines() {
    let i = 0;
    function next() {
        if (i < lines.length) {
            terminal.innerText += lines[i] + "\n";
            i++;
            setTimeout(next, 1000);
        } else {
            startLoading();
        }
    }
    next();
}

/* Random logs */
function randomLogs() {
    const t = setInterval(() => {
        if (finished) return clearInterval(t);
        terminal.innerText += "\n" + extraLogs[rand(0, extraLogs.length)];
        terminal.scrollTop = terminal.scrollHeight;
    }, rand(2500,5000));
}

/* Slow loader with suspense */
function startLoading() {
    function load() {
        percent += rand(1,2); // very slow
        if (percent > 100) percent = 100;

        bar.style.width = percent + "%";
        statusText.innerText = percent + "% | Processing...";

        if (percent > 70) document.body.classList.add("flicker");
        if (percent > 90) document.body.classList.add("glitch");

        if (percent >= 99 && percent < 100) {
            percent = 99;
            statusText.innerText = "99% | FINALIZING...";
            setTimeout(() => {
                percent = 100;
                bar.style.width = "100%";
                statusText.innerText = "100% COMPLETE";
                finalSequence();
            }, 6000); // suspense pause
            return;
        }

        if (percent < 99) {
            setTimeout(load, rand(350,800));
        }
    }
    load();
}

/* Ambient beep (subtle) */
function ambientBeep() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        setInterval(() => {
            if (finished) return;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "sine";
            o.frequency.value = rand(600, 1200);
            g.gain.value = 0.02;
            o.connect(g).connect(ctx.destination);
            o.start();
            setTimeout(()=>o.stop(), 80);
        }, 1800);
    } catch(e) {}
}

/* Voice announcements */
function playVoice(message) {
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1.1;
    utterance.pitch = 1;
    speechSynthesis.speak(utterance);
}

/* Vibration */
function vibratePattern() {const terminal = document.getElementById("terminal");
const bar = document.getElementById("bar");
const statusText = document.getElementById("status");

const ipText = document.getElementById("ip");
const timeText = document.getElementById("time");
const deviceText = document.getElementById("device");

let percent = 0;
let finished = false;

/* Start simulation when button is clicked */
window.onload = () => {
    const startBtn = document.getElementById("startBtn");
    startBtn.addEventListener("click", () => {
        startBtn.style.display = "none"; // hide button
        startSimulation();
    });
};

function startSimulation() {
    updateTopBar();
    typeLines();
    randomLogs();
    bindQuickExit();
    ambientBeep();
}

/* Top bar */
function updateTopBar() {
    setInterval(() => {
        ipText.innerText =
            "IP: " + rand(100,255)+"."+rand(0,255)+"."+rand(0,255)+"."+rand(0,255);
        timeText.innerText = new Date().toLocaleTimeString();
        deviceText.innerText = navigator.platform || "device";
    }, 2000);
}

/* Random */
function rand(min,max){
    return Math.floor(Math.random()*(max-min)+min);
}

/* Logs (sci-fi themed) */
const lines = [
"[INIT] Mission control boot sequence...",
"[NODE] Quantum relay engaged",
"[CRYPTO] Secure handshake verified",
"[SCAN] Whats App chat and photo copied...",
"[AI] Predictive model calibration...",
"[INDEX] Star chart indexing...",
"[INDEX] Communication logs simulation...",
"[SCAN]] Online payment and Bank details",
"[UPLOAD] Preparing test payload..."
];

const extraLogs = [
"[AI] Heuristic model updating...",
"[SYNC] Signal stream stabilized",
"[TRACE] Non-identifying telemetry only",
"[SEC] Message check",
"[PROC] Background tasks queued",
"[NET] Throughput optimized...",
"[ENGINE] Thruster calibration check...",
"[SENSOR] Deep space scan in progress...",
"[SENDING] ALL COPIED DETAIL SENDING..."
];

/* Typing */
function typeLines() {
    let i = 0;
    function next() {
        if (i < lines.length) {
            terminal.innerText += lines[i] + "\n";
            i++;
            setTimeout(next, 1000);
        } else {
            startLoading();
        }
    }
    next();
}

/* Random logs */
function randomLogs() {
    const t = setInterval(() => {
        if (finished) return clearInterval(t);
        terminal.innerText += "\n" + extraLogs[rand(0, extraLogs.length)];
        terminal.scrollTop = terminal.scrollHeight;
    }, rand(2500,5000));
}

/* Slow loader with suspense */
function startLoading() {
    function load() {
        percent += rand(1,2);
        if (percent > 100) percent = 100;

        bar.style.width = percent + "%";
        statusText.innerText = percent + "% | Processing...";

        if (percent > 70) document.body.classList.add("flicker");
        if (percent > 90) document.body.classList.add("glitch");

        if (percent >= 99 && percent < 100) {
            percent = 99;
            statusText.innerText = "99% | FINALIZING...";
            setTimeout(() => {
                percent = 100;
                bar.style.width = "100%";
                statusText.innerText = "100% COMPLETE";
                finalSequence();
            }, 6000);
            return;
        }

        if (percent < 99) {
            setTimeout(load, rand(350,800));
        }
    }
    load();
}

/* Ambient beep */
function ambientBeep() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        setInterval(() => {
            if (finished) return;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "sine";
            o.frequency.value = rand(600, 1200);
            g.gain.value = 0.02;
            o.connect(g).connect(ctx.destination);
            o.start();
            setTimeout(()=>o.stop(), 80);
        }, 1800);
    } catch(e) {}
}

/* Voice announcements */
function playVoice(message) {
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 5.5;
    utterance.pitch = 10;
    speechSynthesis.speak(utterance);
}

/* Vibration */
function vibratePattern() {
    if (navigator.vibrate) {
        navigator.vibrate([300, 150, 300]);
    }
}

/* Final */
function finalSequence() {
    setTimeout(() => {
        terminal.innerText += "\n[FINAL] Mission simulation complete.";
        playVoice("Mission simulation complete.");
        vibratePattern();
    }, 1500);

    setTimeout(() => {
        terminal.innerText += "\n[NOTE] All systems stable. No real data accessed.";
        playVoice("All systems stable. No real data accessed.");
    }, 3000);

    setTimeout(() => {
        exitPrank();
    }, 5000);
}

/* Quick exit */
function bindQuickExit() {
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") exitPrank();
    });
    document.addEventListener("click", () => {
        exitPrank();
    }, { once: true });
}

/* Exit */
function exitPrank() {
    if (finished) return;
    finished = true;
    document.getElementById("container").style.display = "none";
    document.getElementById("final").style.display = "block";
}

    if (navigator.vibrate) {
        navigator.vibrate([300, 150, 300]);
    }
}

/* Final */
function finalSequence() {
    setTimeout(() => {
        terminal.innerText += "\n[FINAL] Mission simulation complete.";
        playVoice("Mission simulation complete.");
        vibratePattern();
    }, 1500);

    setTimeout(() => {
        terminal.innerText += "\n[NOTE] All systems stable. No real data accessed.";
        playVoice("All systems stable. No real data accessed.");
    }, 3000);

    setTimeout(() => {
        exitPrank();
    }, 5000);
}

/* Quick exit */
function bindQuickExit() {
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") exitPrank();
    });
    document.addEventListener("click", () => {
        exitPrank();
    }, { once: true });
}

/* Exit */
function exitPrank() {
    if (finished) return;
    finished = true;
    document.getElementById("container").style.display = "none";
    document.getElementById("final").style.display = "block";
}
