import { torre, portatil, lamina } from "./arte.js";
import { icono } from "./iconos.js";
import { panel } from "./audio.js";
import { componentes, teoria, laptops, historia } from "../data/biblioteca.js";
import { campos, inicio, restaurar, evaluar, resumen } from "./equipo.js";
import { pasos } from "./guias.js";

const menu = {
    componentes: "Componentes",
    armado: "Armado paso a paso",
    simulador: "Simulador de PC",
    mantenimiento: "Mantenimiento",
    laptop: "Laptops",
    teoria: "Teoría",
    historia: "Historia",
};
const modos = { armado: "Armado", limpieza: "Limpieza", desarme: "Desarmado" };
const principal = document.querySelector("main"),
    dialogo = document.querySelector("dialog");
const datos = {};
let tipo = "torre",
    seleccion = 0;
try {
    tipo = localStorage.getItem("ga:tipo") === "laptop" ? "laptop" : "torre";
    document.body.classList.toggle("noche", localStorage.getItem("ga:tema") === "noche");
} catch {
    /* Sin acceso al almacenamiento. */
}
for (const clave of Object.keys(campos)) {
    let copia;
    try {
        copia = JSON.parse(localStorage.getItem("ga:" + clave));
    } catch {
        /* Se usa el perfil inicial. */
    }
    datos[clave] = restaurar(clave, copia);
}
/** La configuración se conserva por formato de equipo, también al recorrer otras secciones. */
function guardar() {
    try {
        localStorage.setItem("ga:tipo", tipo);
        localStorage.setItem("ga:" + tipo, JSON.stringify(datos[tipo]));
        localStorage.setItem("ga:tema", document.body.classList.contains("noche") ? "noche" : "dia");
        return true;
    } catch {
        return false;
    }
}
/** Selector compartido por el gabinete, el simulador y mantenimiento. */
function selector() {
    return `<div class="selector" role="group" aria-label="Tipo de equipo">${["torre", "laptop"].map((id) => `<button data-tipo="${id}" aria-pressed="${tipo === id}">${icono(id)} ${id === "torre" ? "Escritorio" : "Laptop"}</button>`).join("")}</div>`;
}
/** Ancla cada llamada en el plano exacto de la pieza y deja el texto fuera del dibujo. */
function visor() {
    const pc = tipo === "torre";
    const marcas = pc
        ? [
              ["cpu", "CPU", 239, 227, 151, 0],
              ["gpu", "GPU", 261, 359, 329, 0],
              ["fuente", "Fuente", 228, 442, 487, 0],
              ["ram", "RAM", 348, 237, 82, 1],
              ["fan", "Ventilador", 535, 388, 324, 1],
          ]
        : [
              ["fan", "Turbina", 299, 325, 201, 0],
              ["ram", "RAM", 361, 378, 340, 0],
              ["bateria", "Batería", 302, 429, 500, 0],
              ["pantalla", "Pantalla", 561, 199, 115, 1],
              ["nvme", "SSD", 471, 418, 336, 1],
          ];
    return `<div class="visor"><div class="dibujo">${pc ? torre() : portatil()}
    ${marcas
        .map(
            ([
                id,
                t,
                x,
                y,
                fila,
                der,
            ]) => `<a class="etiqueta ${der ? "derecha" : ""}" href="#componentes/${id}" aria-label="${t}">
        <svg viewBox="0 0 760 590" aria-hidden="true"><path d="M${der ? 695 : 65} ${fila}H${x + (der ? 1 : -1) * Math.abs(y - fila)}L${x} ${y}"/><ellipse class="zona" cx="${x}" cy="${y}" rx="${id === "gpu" ? 91 : 45}" ry="${id === "gpu" ? 27 : 45}"/><circle cx="${x}" cy="${y}" r="10"/><circle cx="${x}" cy="${y}" r="3"/></svg>
        <span style="top:${fila / 5.9}%">${t}</span></a>`
        )
        .join("")}</div>
        <div class="pie-visor">${selector()}<span>${icono("mano")} Selecciona una pieza para explorar</span></div></div>`;
}
/** Menú principal navegable con números, flechas, ratón o toque. */
function portada() {
    return `<div class="portada"><section class="panel-menu"><div class="sobre"><i></i> Enciclopedia de hardware</div>
    <h1>Explora tu PC<span class="punto">.</span></h1>
    <nav aria-label="Menú principal">${Object.entries(menu)
        .map(
            ([id, nombre], i) =>
                `<a class="opcion ${i === seleccion ? "elegida" : ""}" href="#${id}" data-indice="${i}">${icono(id)}<span>${nombre}</span><small>0${i + 1}</small>${icono("siguiente")}</a>`
        )
        .join("")}</nav></section>
    ${visor()}</div>`;
}
/** Cabecera con regreso explícito, incluso cuando se abre un enlace directo. */
function cabecera(id, titulo = menu[id], atras = "inicio") {
    return `<div class="ruta"><a href="#${atras}" class="volver">${icono("volver")}${atras === "inicio" ? "Menú principal" : menu[atras]}</a>${atras === id ? "" : `<span>/</span>${menu[id] ?? "Gabinete Abierto"}`}</div><h1>${titulo}</h1>`;
}
/** Fichas con acceso directo a cada artículo, sin duplicar su cuerpo en el índice. */
function lecturas(id, coleccion, slug) {
    const indice = coleccion.findIndex(([clave], i) => (id === "componentes" ? clave : String(i)) === slug);
    if (indice < 0)
        return (
            cabecera(id) +
            `<section class="catalogo">${coleccion.map(([clave, titulo, descripcion], i) => `<a class="tarjeta" href="#${id}/${id === "componentes" ? clave : i}"><div class="lamina">${lamina(clave)}</div><h2>${titulo} ${icono("siguiente")}</h2><p>${descripcion}</p></a>`).join("")}</section>`
        );
    const [pieza, titulo, ...parrafos] = coleccion[indice];
    const [clave, otro] = coleccion[(indice + 1) % coleccion.length];
    const titulos =
        id === "componentes"
            ? ["Qué hace", "Cómo identificarlo", "En la práctica"]
            : ["Concepto", "Cómo funciona", "En la práctica"];
    return (
        cabecera(id, titulo, id) +
        `<section class="doble"><div class="lamina grande">${lamina(pieza)}</div><article>${parrafos.map((p, i) => `<h2>${titulos[i]}</h2><p>${p}</p>`).join("")}
    <div class="acciones"><a class="boton primario" href="#${id}/${id === "componentes" ? clave : (indice + 1) % coleccion.length}">${otro} ${icono("siguiente")}</a><a class="boton" href="#simulador">Simulador</a></div></article></section>`
    );
}
/** Cada hito tiene una ruta para enlazarlo desde el buscador. */
function cronologia(slug) {
    return (
        cabecera("historia", "Historia de la PC") +
        `<div class="cronologia">${historia.map(([fecha, nombre, texto], i) => `<article id="hito-${i}" class="${slug === String(i) ? "destacado" : ""}"><strong>${fecha}</strong><h2>${nombre}</h2><p>${texto}</p></article>`).join("")}</div>`
    );
}
/** Enlaza al procedimiento específico del perfil actual. */
function enlaces() {
    return `<div class="acciones"><a href="#guia/desarme" class="boton primario">Desarmar mi ${tipo === "torre" ? "PC" : "laptop"} ${icono("siguiente")}</a><a href="#guia/limpieza" class="boton">Limpiar</a>${tipo === "torre" ? '<a href="#guia/armado" class="boton">Armar</a>' : ""}</div>`;
}
/** Separa las advertencias de plataforma de las puntuaciones orientativas. */
function resultado() {
    const { avisos, margen, resultados, capacidades } = evaluar(tipo, datos[tipo]);
    return `<h2>${avisos.length ? "Revisa la configuración" : "Rendimiento estimado"}</h2>
        ${avisos.map((t) => `<p class="alerta">${t}</p>`).join("")}
        ${resultados.map(({ nombre, puntos, limite }) => `<section class="medida"><b>${nombre}</b><strong>${puntos}/100</strong><meter min="0" max="100" value="${puntos}">${puntos}</meter><small>${puntos === 100 ? "Objetivo cubierto" : `Recurso limitante: ${limite}`}</small></section>`).join("")}
        ${tipo === "torre" ? `<p>Potencia con margen: <b>${margen} W</b>. Verifica BIOS, conectores, dimensiones, refrigeración y requisitos del fabricante.</p>` : "<p>Perfiles móviles aproximados. La potencia y las piezas extraíbles dependen del modelo exacto.</p>"}
        <details><summary>¿Cómo se calcula?</summary><p>Escala didáctica, sin mediciones de FPS. Se divide cada capacidad por la demanda y se toma el valor más bajo, limitado al 100 %. Por ejemplo, 8 GB frente a 16 GB da hasta 50 puntos.</p>
        <p>Orden: índice CPU / índice GPU / GB de RAM / índice del disco principal. Tu perfil: ${capacidades.join(" / ")}.</p>
        ${resultados.map((r) => `<p>${r.nombre}: ${r.metas.join(" / ")}</p>`).join("")}
        <p>Los índices son aproximaciones editoriales. La unidad secundaria y el tipo de refrigeración cambian la guía. La estimación supone temperaturas normales y omite diferencias de controladores, canales de memoria y aplicaciones.${tipo === "torre" ? " Potencia orientativa: CPU + GPU + 75 W para el resto, con 25 % adicional." : ""}</p></details>
        ${enlaces()}<details class="preview"><summary>Ver mi equipo ilustrado</summary>${modelo()}<p>Esquema según el tipo de piezas. La ubicación y el tamaño reales varían por modelo.</p></details>`;
}
/** Vista esquemática de las variantes elegidas; la portada conserva el mapa de referencia. */
function modelo() {
    return `<div class="lamina grande">${tipo === "torre" ? torre(datos.torre) : portatil(datos.laptop)}</div>`;
}
/** Modifica solo el resultado al cambiar un campo para conservar foco y posición. */
function simulador() {
    return (
        cabecera("simulador") +
        `<div class="entre">${selector()}<span id="guardado">Elige tus piezas o la opción más parecida.</span></div>
    <div class="doble"><section class="formulario tarjeta"><div class="entre"><h2>Mi equipo</h2><button class="texto" id="reset">Restablecer</button></div><div class="campos">${Object.entries(
        campos[tipo]
    )
        .map(
            ([k, [nombre, lista]]) =>
                `<label>${nombre}<select name="${k}">${lista.map((valor, i) => `<option value="${i}" ${i === datos[tipo][k] ? "selected" : ""}>${valor}</option>`).join("")}</select></label>`
        )
        .join("")}</div></section>
    <article aria-live="polite" id="resultado">${resultado()}</article></div>`
    );
}
/** Muestra la selección que dará origen a los pasos antes de empezar. */
function taller(armar) {
    return (
        cabecera(armar ? "armado" : "mantenimiento") +
        `<div class="doble">${modelo()}
    <article>${armar ? "" : selector()}<h2>${armar ? "Prepara tu PC de escritorio" : "¿Qué necesitas hacer?"}</h2>
    <p>${armar ? "Revisa tus piezas antes de empezar. El orden puede cambiar en gabinetes compactos." : "Para retirar polvo suele bastar la limpieza. Reserva el desarmado para acceder a piezas o cambiarlas."}</p>
    <p>${resumen(tipo, datos[tipo])}</p><a href="#simulador" class="texto">Cambiar componentes</a>${armar ? '<div class="acciones"><a class="boton primario" href="#guia/armado">Comenzar armado ' + icono("siguiente") + "</a></div>" : enlaces()}</article></div>`
    );
}
/** Lista completa imprimible y vista de un paso, con la misma fuente de instrucciones. */
function guia(modo, numero) {
    if (!Object.hasOwn(modos, modo)) return taller(false);
    const armar = modo === "armado",
        id = armar ? "armado" : "mantenimiento";
    const perfil = datos[tipo],
        avisos = evaluar(tipo, perfil).avisos;
    const apta = modo === "armado" && !avisos.length && perfil.cool !== 5;
    const lista = pasos(tipo, perfil, modo);
    const n = Math.max(0, Math.min(lista.length - 1, Number.parseInt(numero, 10) || 0));
    const cab = cabecera(id, modos[modo] + " · " + (tipo === "torre" ? "Escritorio" : "Laptop"), id);
    const avisar = avisos.length
        ? `<p class="alerta">No enciendas el equipo. ${avisos.join(" ")} <a href="#simulador">Editar selección</a></p>`
        : "";
    if (armar && avisos.length) return cab + avisar;
    return (
        cab +
        `<details class="perfil"><summary>Mi configuración</summary><p>${resumen(tipo, perfil)}</p><a href="#simulador">Editar componentes</a></details>${avisar}
    <div class="entre progreso"><label>Paso <select id="paso" aria-label="Ir al paso">${lista.map(({ titulo }, i) => `<option value="${i}" ${i === n ? "selected" : ""}>${i + 1}. ${titulo}</option>`).join("")}</select></label><button id="imprimir" class="texto">Imprimir guía completa</button></div>
    <progress value="${n + 1}" max="${lista.length}"></progress>
    ${lista
        .map(
            (
                { id, accion, titulo, texto, alerta },
                i
            ) => `<section class="doble instruccion ${n === i ? "visible" : ""}"><div class="lamina grande">${lamina(id, accion)}</div><article>
        <div class="sobre">Paso ${i + 1} de ${lista.length}</div><h2>${titulo}</h2><p>${texto}</p>${alerta ? `<p class="alerta">${alerta}</p>` : ""}</article></section>`
        )
        .join("")}
    <div class="acciones avance">${n ? `<a class="boton" href="#guia/${modo}/${n - 1}">${icono("volver")} Anterior</a>` : ""}
    ${n + 1 < lista.length ? `<a class="boton primario" href="#guia/${modo}/${n + 1}">Siguiente ${icono("siguiente")}</a>` : `<a href="#${modo === "desarme" && tipo === "torre" && perfil.cool !== 5 ? "armado" : "inicio"}" class="boton primario">${modo === "desarme" && tipo === "torre" && perfil.cool !== 5 ? "Volver a armar" : apta ? "Finalizar armado" : "Volver al menú"}</a>`}</div>`
    );
}
/** Fuentes de consulta, autoría y control de los datos locales. */
function acerca() {
    return (
        cabecera("acerca", "Gabinete Abierto") +
        `<article class="lectura"><h2>Créditos</h2>
    <p>Idea y desarrollo: Jean Paul Luna Flores.</p>
    <p>Web oficial: <a class="web-autor" href="https://portafolio-jean-paul.onrender.com/" target="_blank" rel="noopener noreferrer">https://portafolio-jean-paul.onrender.com/</a></p>
    <p>Asistencia: OpenCode, GPT-6.3 Astra. Ilustraciones SVG y música original por código. Tipografías Archivo Black, Space Grotesk e IBM Plex Mono (OFL).</p>
    <h2>Para seguir aprendiendo</h2><ul>
    <li><a href="https://www.intel.la/content/www/xl/es/gaming/resources/how-to-build-a-gaming-pc.html">Intel · Armado de una PC</a></li>
    <li><a href="https://www.dell.com/support/home/es-es?app=manuals">Dell · Manuales de servicio por modelo</a></li>
    <li><a href="https://www.ifixit.com/Device/PC_Laptop">iFixit · Reparación de laptops</a></li>
    <li><a href="https://www.computerhistory.org/timeline/">Computer History Museum · Cronología</a></li></ul>
    <h2>Privacidad</h2><p>Tus datos son tuyos. Sin cuenta ni base de datos: las selecciones, el tema y las preferencias de sonido quedan en tu navegador. Los MP3 importados permanecen en la pestaña. El alojamiento recibe las solicitudes normales de carga del sitio.</p>
    <div class="acciones"><button class="boton" id="descargar">Descargar mis datos</button><button class="boton" id="borrar">Borrar datos locales</button></div>
    <h2>Términos de uso</h2><p>Material educativo. Las figuras son esquemas y las estimaciones son orientativas. Consulta el manual de cada pieza y recurre a personal técnico si no puedes verificar los pasos o las condiciones de seguridad.</p></article>`
    );
}
/** Usa únicamente claves conocidas en la selección de vistas. */
function pintar() {
    const [id, slug, n] = location.hash.slice(1).split("/");
    if (dialogo.open) dialogo.close();
    if (id === "armado" || (id === "guia" && slug === "armado")) {
        tipo = "torre";
        guardar();
    }
    if (id === "laptop") {
        tipo = "laptop";
        guardar();
    }
    const paginas = {
        componentes: () => lecturas("componentes", componentes, slug),
        teoria: () => lecturas("teoria", teoria, slug),
        laptop: () => lecturas("laptop", laptops, slug),
        historia: () => cronologia(slug),
        simulador,
        armado: () => taller(true),
        mantenimiento: () => taller(false),
        guia: () => guia(slug, n),
        acerca,
    };
    principal.innerHTML = `<div class="vista">${Object.hasOwn(paginas, id) ? paginas[id]() : portada()}</div>`;
    document.title = (principal.querySelector("h1")?.textContent ?? "Enciclopedia") + " · Gabinete Abierto";
    principal.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    principal.querySelector(".destacado")?.scrollIntoView({ block: "center" });
}
/** Diálogo accesible con retorno automático del foco al disparador. */
function abrir(titulo, cuerpo) {
    dialogo.innerHTML = `<div class="entre"><h2 id="titulo-dialogo">${titulo}</h2><button class="cerrar" aria-label="Cerrar">${icono("cerrar")}</button></div>${cuerpo}`;
    dialogo.querySelector(".cerrar").onclick = () => dialogo.close();
    dialogo.showModal();
}
/** Búsqueda sobre el texto completo, insensible a acentos. */
function buscar() {
    abrir(
        "Buscar en la enciclopedia",
        '<input type="search" aria-label="Buscar" placeholder="Ej.: SSD, pasta térmica, BIOS…"><div class="resultados"></div>'
    );
    const entradas = Object.entries(menu).map(([id, nombre]) => [id, nombre, nombre]);
    for (const [id, coleccion] of Object.entries({ componentes, teoria, laptop: laptops, historia })) {
        coleccion.forEach((fila, i) =>
            entradas.push([`${id}/${id === "componentes" ? fila[0] : i}`, fila[1], fila.join(" ")])
        );
    }
    const input = dialogo.querySelector("input");
    /** Normaliza también las vocales acentuadas sin alterar los títulos visibles. */
    function normalizar(s) {
        return s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
    }
    input.oninput = () => {
        const q = normalizar(input.value.trim());
        const filas = entradas
            .filter(([, nombre, texto]) => normalizar(texto).includes(q))
            .sort((a, b) => Number(normalizar(b[1]).includes(q)) - Number(normalizar(a[1]).includes(q)));
        dialogo.querySelector(".resultados").innerHTML =
            filas.map(([ruta, nombre]) => `<a href="#${ruta}">${nombre} ${icono("siguiente")}</a>`).join("") ||
            "<p>Sin resultados. Prueba con otra palabra.</p>";
    };
    input.onkeydown = (e) => {
        if (e.key === "Enter") dialogo.querySelector("a")?.click();
    };
    input.oninput();
    input.focus();
}
/** Mantiene la selección visual y el atajo de Enter sincronizados. */
function elegir(i) {
    seleccion = i;
    principal.querySelectorAll(".opcion").forEach((a, k) => a.classList.toggle("elegida", k === i));
}
/** Gestiona acciones de las vistas sin instalar manejadores adicionales al cambiar de ruta. */
function pulsar(e) {
    const b = e.target.closest("button,a");
    if (!b) return;
    if (b.matches("dialog a")) dialogo.close();
    if (b.dataset.tipo) {
        tipo = b.dataset.tipo;
        guardar();
        pintar();
    }
    if (b.id === "reset") {
        datos[tipo] = { ...inicio[tipo] };
        guardar();
        pintar();
    }
    if (b.id === "imprimir") {
        document.querySelector(".perfil").open = true;
        window.print();
    }
    if (b.id === "tema") {
        document.body.classList.toggle("noche");
        guardar();
        tema();
    }
    if (b.id === "buscar") buscar();
    if (["pista", "sonido"].includes(b.id)) panel(abrir);
    if (b.id === "descargar") {
        const a = document.createElement("a");
        const copia = Object.fromEntries(
            Object.keys(localStorage)
                .filter((k) => k.startsWith("ga:"))
                .map((k) => [k, localStorage.getItem(k)])
        );
        a.href = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(copia, null, 2));
        a.download = "gabinete-abierto.json";
        a.click();
    }
    if (b.id === "borrar" && confirm("¿Borrar los equipos y ajustes de Gabinete Abierto en este navegador?")) {
        Object.keys(localStorage)
            .filter((k) => k.startsWith("ga:"))
            .forEach((k) => localStorage.removeItem(k));
        location.reload();
    }
}
/** No captura atajos mientras se escribe o se opera un selector nativo. */
function atajo(e) {
    if (dialogo.open || e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input,select,textarea")) return;
    if (e.key === "/") {
        e.preventDefault();
        buscar();
        return;
    }
    if (e.key === "Escape") {
        location.hash = principal.querySelector(".volver")?.hash || "#inicio";
        return;
    }
    const opciones = principal.querySelectorAll(".opcion");
    if (!opciones.length) return;
    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        opciones[(seleccion + (e.key === "ArrowDown" ? 1 : -1) + opciones.length) % opciones.length].focus();
    } else if (/^[1-7]$/.test(e.key)) {
        elegir(Number(e.key) - 1);
        opciones[seleccion].click();
    } else if (e.key === "Enter" && !e.target.closest("button,a")) opciones[seleccion].click();
}
/** El icono muestra el modo disponible al pulsar. */
function tema() {
    document.querySelector("#tema").innerHTML = icono(document.body.classList.contains("noche") ? "sol" : "luna");
}
document.querySelectorAll("[data-icono]").forEach((n) => (n.innerHTML = icono(n.dataset.icono)));
document.addEventListener("keydown", atajo);
document.addEventListener("click", pulsar);
for (const evento of ["pointerover", "focusin"])
    principal.addEventListener(evento, (e) => {
        const a = e.target.closest(".opcion");
        if (a) elegir(Number(a.dataset.indice));
    });
principal.addEventListener("change", (e) => {
    const campo = e.target;
    if (campo.id === "paso") {
        location.hash = location.hash.split("/").slice(0, 2).join("/") + "/" + campo.value;
        return;
    }
    if (!campo.closest(".formulario")) return;
    datos[tipo][campo.name] = Number(campo.value);
    document.querySelector("#guardado").textContent = guardar()
        ? "Guardado en este navegador"
        : "Disponible solo durante esta visita";
    const mostrar = principal.querySelector(".preview")?.open;
    document.querySelector("#resultado").innerHTML = resultado();
    principal.querySelector(".preview").open = mostrar;
});
window.addEventListener("hashchange", pintar);
tema();
pintar();
