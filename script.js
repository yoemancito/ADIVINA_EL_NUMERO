const coreNumber = Math.floor(Math.random() * 100) + 1;
let logAttempts = [];
let remainingTime = 60;
let locked = false;

const input = document.getElementById("inputNum");
const button = document.getElementById("fireBtn");
const status = document.getElementById("status");
const tries = document.getElementById("tries");
const time = document.getElementById("time");
const reactor = document.querySelector(".reactor");

const clock = setInterval(() => {
    if (remainingTime > 0) {
        remainingTime--;
        time.textContent = `⏳ ${remainingTime}`;
    } else {
        clearInterval(clock);
        shutdown(false);
    }
}, 1000);

function inject() {
    if (locked) return;

    const value = Number(input.value);

    if (!value || value < 1 || value > 100) {
        status.textContent = "⚠️ Valor fuera de rango";
        return;
    }

    const diff = Math.abs(coreNumber - value);
    logAttempts.push(value);
    tries.textContent = "Intentos: " + logAttempts.join(" | ");

    reactor.className = "reactor";

    if (diff === 0) {
        status.textContent = "✅ Núcleo estabilizado";
        reactor.classList.add("core-stable");
        shutdown(true);
    }
    else if (diff <= 5) {
        status.textContent = "🔥 CALIENTE";
        reactor.classList.add("danger");
    }
    else if (diff <= 15) {
        status.textContent = "⚠️ TIBIO";
        reactor.classList.add("warning");
    }
    else {
        status.textContent = "❄️ FRIO";
        reactor.classList.add("safe");
    } 

    input.value = "";
    input.focus();
}

function shutdown(win) {
    locked = true;
    input.disabled = true;
    button.disabled = true;

    if (!win) {
        status.textContent = `☠️ Fusión del reactor. Número: ${coreNumber}`;
        reactor.classList.add("danger");
    }
}

button.addEventListener("click", inject);
input.addEventListener("keydown", e => {
    if (e.key === "Enter") inject();
});
