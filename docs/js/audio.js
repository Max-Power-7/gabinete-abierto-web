import { icono } from "./iconos.js";
const audio = new Audio();
const pistas = await fetch("data/pistas.json")
    .then((r) => r.json())
    .catch(() => []);
let volumen = 0.5,
    efectos = true,
    activo = true,
    indice = 0,
    contexto,
    animacion,
    iniciado = false;
try {
    const prefs = JSON.parse(localStorage.getItem("ga:audio"));
    if (prefs) {
        volumen = Math.min(1, Math.max(0, Number(prefs.volumen) || 0));
        efectos = !!prefs.efectos;
        activo = !!prefs.activo;
    }
} catch {
    /* Navegación privada. */
}

/** Refleja la pista actual sin interpretar nombres de archivos como HTML. */
function estado() {
    document.querySelector("#nombre").textContent = pistas[indice]?.titulo ?? "Importar música";
    document.querySelector("#sonido").innerHTML = icono(activo || efectos ? "sonido" : "silencio");
    document.querySelector("#pista").classList.toggle("suena", !audio.paused);
    const control = document.querySelector("#reproducir");
    if (control) {
        control.innerHTML = icono(activo ? "pausa" : "play") + (activo ? "Pausar" : "Reproducir");
        document.querySelector("#actual").textContent = document.querySelector("#nombre").textContent;
    }
}
/** El archivo activo se descarga recién después del primer gesto. */
function tocar() {
    cancelAnimationFrame(animacion);
    if (!activo || !pistas[indice]) {
        audio.pause();
        estado();
        return;
    }
    audio.volume = 0;
    if (audio.getAttribute("src") !== pistas[indice].archivo) audio.src = pistas[indice].archivo;
    audio
        .play()
        .then(() => {
            const inicio = performance.now();
            /** Eleva progresivamente la ganancia sin mantener un bucle permanente. */
            function entrada(t) {
                audio.volume = volumen * Math.max(0, Math.min(1, (t - inicio) / 1400));
                if (t < inicio + 1400) animacion = requestAnimationFrame(entrada);
            }
            animacion = requestAnimationFrame(entrada);
            estado();
        })
        .catch(() => {
            activo = false;
            estado();
        });
}
/** Retroalimentación breve con altura diferente para selección, apertura y retroceso. */
function pulso(hz, duracion) {
    if (!efectos || !contexto) return;
    const tono = contexto.createOscillator(),
        nivel = contexto.createGain(),
        t = contexto.currentTime;
    tono.type = "triangle";
    tono.frequency.setValueAtTime(hz, t);
    tono.frequency.exponentialRampToValueAtTime(hz * 1.5, t + duracion);
    nivel.gain.setValueAtTime(0.045, t);
    nivel.gain.exponentialRampToValueAtTime(0.0001, t + duracion);
    tono.connect(nivel).connect(contexto.destination);
    tono.start(t);
    tono.stop(t + duracion);
}
/** Guarda solo preferencias; las URL de MP3 locales duran lo que la pestaña. */
function guardar() {
    try {
        localStorage.setItem("ga:audio", JSON.stringify({ volumen, efectos, activo }));
    } catch {
        /* Solo sesión. */
    }
    estado();
}
/** Avanza en bucle por originales e importaciones. */
function siguiente() {
    if (!pistas.length) return;
    indice = (indice + 1) % pistas.length;
    activo = true;
    tocar();
    guardar();
}
/** Conecta los controles del diálogo al reproductor persistente. */
export function panel(abrir) {
    abrir(
        "Sonido y música",
        `<h3 id="actual"></h3><div class="acciones"><button class="boton primario" id="reproducir"></button><button class="boton" id="otra">Siguiente ${icono("siguiente")}</button></div>
    <label>Volumen de música<input type="range" min="0" max="1" step=".01" value="${volumen}" id="volumen"></label>
    <label><input type="checkbox" id="efectos" ${efectos ? "checked" : ""}> Efectos de la interfaz</label>
    <label>Importar MP3 solo en esta pestaña<input type="file" accept=".mp3,audio/mpeg" id="archivos" multiple></label>`
    );
    estado();
    document.querySelector("#reproducir").onclick = () => {
        activo = !activo;
        tocar();
        guardar();
    };
    document.querySelector("#otra").onclick = siguiente;
    document.querySelector("#volumen").oninput = (e) => {
        volumen = audio.volume = Number(e.target.value);
        guardar();
    };
    document.querySelector("#efectos").onchange = (e) => {
        efectos = e.target.checked;
        guardar();
    };
    document.querySelector("#archivos").onchange = (e) => {
        if (!e.target.files.length) return;
        indice = pistas.length;
        for (const f of e.target.files) pistas.push({ titulo: f.name, archivo: URL.createObjectURL(f) });
        activo = true;
        tocar();
        guardar();
    };
}
/** Desbloquea Web Audio y la banda sonora desde una acción real. */
function iniciar() {
    if (iniciado) return;
    iniciado = true;
    if (window.AudioContext) contexto = new AudioContext();
    tocar();
}
estado();
audio.onended = siguiente;
document.addEventListener("pointerdown", iniciar, { once: true });
document.addEventListener("keydown", iniciar, { once: true });
document.addEventListener("pointerover", (e) => {
    const control = e.target.closest("a,button");
    if (control && !control.contains(e.relatedTarget)) pulso(470, 0.055);
});
document.addEventListener(
    "click",
    (e) => {
        const boton = e.target.closest("a,button");
        if (boton) pulso(boton.matches(".volver,.cerrar") ? 240 : boton.matches(".etiqueta") ? 850 : 640, 0.12);
    },
    true
);
