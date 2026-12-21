// Piezas de la mesa de trabajo. Los colores se conservan entre la vista general y las guías.
const tinta = "#191c1a",
    blanco = "#fffef4",
    gris = "#b7bcb6",
    oscuro = "#404744",
    verde = "#bdff39",
    naranja = "#ff7842";

/** Repite elementos de un patrón sin duplicar identificadores de SVG. */
function serie(n, dibujar) {
    return Array.from({ length: n }, (_, i) => dibujar(i)).join("");
}
/** Traza una silueta, abierta por defecto. */
function trazo(d, relleno = "none", ancho = 2, color = tinta) {
    return `<path d="${d}" stroke="${color}" stroke-width="${ancho}" fill="${relleno}"/>`;
}
/** Panel, circuito o botón con borde. */
function caja(x, y, w, h, f = gris, r = 1, b = 2) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke-width="${b}"/>`;
}
/** Punto de anclaje, tornillo o eje. */
function aro(x, y, r, f, b = 2) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke-width="${b}"/>`;
}
/** Ubica una pieza en el plano local de su panel. */
function grupo(transformacion, contenido) {
    return `<g transform="${transformacion}">${contenido}</g>`;
}
/** Envuelve la ilustración en un lienzo escalable; la descripción se toma del texto adyacente. */
function lienzo(contenido, vista = "0 0 760 590") {
    return `<svg viewBox="${vista}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke="${tinta}" stroke-linejoin="round" stroke-linecap="round">${contenido}</svg>`;
}

/** Aspas curvadas con aro de luz y buje, en el plano del ventilador. */
function fan(x, y, r, luz = verde) {
    return grupo(
        `translate(${x} ${y}) scale(${r / 50})`,
        aro(0, 0, 51, tinta, 3) +
            aro(0, 0, 47, luz) +
            aro(0, 0, 40, oscuro) +
            `<g class="aspas">${serie(9, (i) => grupo(`rotate(${i * 40})`, trazo("M-6 -9 Q-22 -23 -9 -38 Q5 -43 14 -36 Q1 -29 6 -8Z", i % 3 === 0 ? blanco : gris, 2.4)))}</g>` +
            aro(0, 0, 14, gris, 3) +
            aro(0, 0, 10, tinta) +
            trazo("M-5 4L0 -4M1 4L6 -4", "none", 2.5, luz)
    );
}
/** Rejilla paralela con remates redondeados. */
function rejilla(x, y, n, alto, paso = 6) {
    return serie(n, (i) => caja(x + i * paso, y, 3, alto, tinta, 1.5, 0));
}
/** Módulo con contactos dorados, chips y muesca. */
function ram(x, y, escala = 1) {
    return grupo(
        `translate(${x} ${y}) scale(${escala})`,
        caja(0, 0, 168, 44, "#699e56", 3, 3) +
            serie(32, (i) => (i === 14 ? "" : caja(5 + 5 * i, 39, 3, 6, "#ffc857", 0, 0))) +
            serie(8, (i) => caja(7 + i * 20, 8, 15, 24, oscuro, 1) + trazo(`M${10 + i * 20} 12h7`, "none", 1, gris)) +
            caja(0, 0, 168, 5, verde)
    );
}
/** Tarjeta con dos ventiladores para las fichas y vista de canto en la torre. */
function grafica(x, y) {
    return grupo(
        `translate(${x} ${y})`,
        trazo("M-9 -6H4V89H-2V1H-9Z", gris) +
            caja(4, 0, 189, 80, oscuro, 5, 3) +
            trazo("M5 61V8H65L90 35H113L136 8H192V24L169 74H119L100 53H79L55 74H5Z", gris) +
            caja(22, 80, 92, 7, "#ffc04a") +
            fan(49, 40, 33) +
            fan(149, 40, 33) +
            rejilla(91, 19, 4, 19, 5)
    );
}
/** Procesador con el triángulo de orientación en la esquina inferior. */
function cpu(x, y) {
    return grupo(
        `translate(${x} ${y})`,
        caja(0, 0, 94, 94, "#4b876b", 3, 3) +
            serie(4, (i) =>
                grupo(
                    `rotate(${90 * i} 47 47)`,
                    serie(13, (j) => caja(11 + 6 * j, 3, 4, 5, "#ffd65c", 0, 0))
                )
            ) +
            caja(11, 11, 72, 72, gris, 6, 3) +
            caja(16, 16, 62, 62, blanco, 3, 1) +
            rejilla(28, 32, 9, 11, 4) +
            trazo("M28 51H60M28 57H46") +
            trazo("M1 93V81L13 93Z", naranja, 1)
    );
}
/** Placa con zócalo, pistas, reguladores y ranuras; sirve de fondo al gabinete. */
function placa() {
    return (
        caja(0, 0, 217, 216, "#53645d", 3, 3) +
        serie(10, (i) => trazo(`M${26 + i * 5} 6v${95 - i * 3}l25 25v29m44 18h33l22 -22v-55`, "none", 1.3, "#91a294")) +
        caja(0, 12, 28, 92, gris) +
        serie(5, (i) => caja(3, 20 + i * 16, 15, 10, oscuro)) +
        serie(9, (i) => caja(42 + 11 * i, 7, 8, 12, gris)) +
        serie(7, (i) => aro(35, 30 + 12 * i, 4, blanco, 1.5)) +
        caja(49, 29, 90, 90, tinta, 4) +
        grupo("translate(56 36) scale(.8)", cpu(0, 0)) +
        serie(4, (i) => caja(151 + 11 * i, 10, 8, 114, i % 2 ? verde : oscuro, 1, 2)) +
        serie(
            3,
            (i) => caja(12, 149 + 22 * i, 128 - i * 14, 10, gris) + caja(17, 152 + 22 * i, 115 - i * 14, 3, tinta, 0, 0)
        ) +
        caja(153, 159, 48, 43, oscuro) +
        rejilla(158, 163, 7, 35) +
        caja(204, 33, 12, 74, tinta) +
        serie(2, (i) => aro(8 + i * 201, 8, 3, blanco) + aro(8 + i * 201, 207, 3, blanco))
    );
}
/** Mangueras y radiador de un circuito sellado. */
function liquida() {
    return (
        caja(18, 9, 186, 48, gris, 5, 3) +
        rejilla(26, 16, 34, 34, 5) +
        serie(
            2,
            (i) =>
                trazo(`M${172 + i * 16} 54q3 ${79 + i * 18} -68 ${54 + i * 17}`, "none", 12, tinta) +
                trazo(`M${172 + i * 16} 54q3 ${79 + i * 18} -68 ${54 + i * 17}`, "none", 5, gris)
        ) +
        caja(41, 88, 67, 65, oscuro, 9, 3) +
        aro(74, 120, 24, verde, 3) +
        aro(74, 120, 17, tinta)
    );
}
/** Vista del interior: cables detrás del disipador, tarjeta y cubierta de la fuente. */
function interior({ gpu = 1, cool = 1, disco = 0, extra = 0 } = {}) {
    return (
        caja(11, 10, 282, 347, oscuro, 1, 4) +
        trazo("M12 11L54 0H294V334L247 358H12Z", "#262d2b") +
        grupo("translate(22 27)", placa()) +
        serie(
            5,
            (i) =>
                trazo(`M230 ${91 + i * 6} Q${276 + i * 5} ${87 + i * 7} ${259 + i * 5} 49T275 20`, "none", 6, tinta) +
                trazo(
                    `M230 ${91 + i * 6} Q${276 + i * 5} ${87 + i * 7} ${259 + i * 5} 49T275 20`,
                    "none",
                    2.2,
                    i === 2 ? naranja : gris
                )
        ) +
        serie(2, (i) =>
            grupo(
                `translate(${172 + i * 23} 38)`,
                trazo("M0 1L8 -4H17V110L8 115H0Z", oscuro) +
                    caja(0, 1, 10, 114, verde, 2, 2.6) +
                    caja(2, 21, 5, 67, "#7ab944", 0, 0) +
                    caja(0, 99, 10, 8, blanco)
            )
        ) +
        (cool === 2 || cool === 5
            ? grupo("translate(14 0) scale(.98)", liquida())
            : cool === 3
              ? grupo("translate(21 25) scale(.54 .8)", pieza("pasivo"))
              : cool === 4
                ? ""
                : cool === 0
                  ? fan(116, 99, 48)
                  : trazo("M43 55L74 38H159V141L137 155H43Z", gris, 3) +
                    rejilla(127, 45, 6, 93, 5) +
                    caja(38, 54, 103, 104, gris, 8, 3) +
                    fan(89, 106, 46, blanco) +
                    serie(4, (i) => aro(45 + (i % 2) * 89, 61 + Math.floor(i / 2) * 90, 2, tinta, 1))) +
        (disco === 0 || extra === 1
            ? caja(68, 166, 98, 15, "#93bc73") + serie(5, (i) => caja(73 + i * 18, 168, 14, 11, tinta))
            : "") +
        serie(5, (i) => caja(23, 189 + i * 16, 40, 10, gris)) +
        (gpu
            ? trazo("M22 214L74 188H254V235L209 261H22Z", gris, 3) +
              trazo("M24 214L73 190H253L209 214Z", oscuro) +
              rejilla(86, 195, 24, 13) +
              caja(20, 213, 193, 48, tinta, 3, 3) +
              caja(24, 218, 185, 29, gris, 2) +
              trazo("M26 245V219H91L104 232H148L159 219H207V245H170L157 237H141L130 245Z", blanco) +
              rejilla(34, 225, 8, 14) +
              caja(99, 249, 97, 5, verde, 1, 0) +
              serie(
                  3,
                  (i) =>
                      trazo(`M${166 + i * 10} 241 q0 ${44 - i * 6} 42 ${39 - i * 6} t44 23`, "none", 9, tinta) +
                      trazo(
                          `M${166 + i * 10} 241 q0 ${44 - i * 6} 42 ${39 - i * 6} t44 23`,
                          "none",
                          4,
                          i === 1 ? naranja : gris
                      )
              )
            : "") +
        trazo("M13 299L65 274H287V354H13Z", gris, 3) +
        rejilla(73, 279, 21, 13) +
        caja(13, 298, 273, 58, "#d5d9d2", 0, 3) +
        caja(23, 304, 125, 47, oscuro, 2) +
        rejilla(30, 310, 12, 34) +
        trazo("M119 309L105 329H115L109 344L130 322H120L128 309Z", verde, 1.5) +
        rejilla(196, 312, 13, 29) +
        serie(4, (i) => aro(6 + (i % 2) * 293, 6 + Math.floor(i / 2) * 358, 3, gris, 1.5))
    );
}
/** Torre isométrica: los tres planos comparten las aristas y las coordenadas de las llamadas. */
export function torre(configuracion) {
    const techo = grupo(
        "matrix(1 .32 1 -.46 150 92)",
        caja(0, 0, 305, 154, blanco, 2, 4) +
            caja(20, 19, 206, 116, "#d8dcd4", 5) +
            rejilla(30, 28, 31, 98) +
            aro(268, 110, 14, gris, 2.5) +
            aro(268, 110, 10, verde) +
            caja(260, 44, 14, 7, tinta) +
            caja(260, 62, 14, 7, tinta) +
            aro(266, 27, 4, oscuro)
    );
    const frente = grupo(
        "matrix(1 -.46 0 1 455 189.6)",
        caja(0, 0, 154, 371, "#c6cbc3", 2, 4) +
            caja(8, 1, 145, 361, blanco, 1, 2.5) +
            caja(19, 14, 123, 302, tinta, 8, 3) +
            caja(23, 18, 115, 294, oscuro, 5, 2) +
            fan(80, 94, 54) +
            fan(80, 235, 54) +
            serie(3, (i) => rejilla(42, 25 + 138 * i, 16, 6, 5)) +
            caja(26, 335, 26, 7, naranja, 2) +
            rejilla(93, 329, 8, 19)
    );
    return lienzo(
        `<path d="M62 471L338 348L657 461L400 581Z" fill="currentColor" opacity=".13" stroke="none"/>` +
            serie(3, (i) =>
                grupo(
                    `translate(${[162, 412, 550][i]} ${[464, 543, 492][i]})`,
                    trazo("M0 -14V9L32 19L48 11V-14Z", oscuro, 3)
                )
            ) +
            techo +
            grupo("matrix(1 .32 0 1 150 92)", caja(0, 0, 305, 371, blanco, 2, 4) + interior(configuracion)) +
            frente +
            trazo("M150 92L304 21.16L609 118.76V490L455 561L150 463Z", "none", 4.5)
    );
}
/** Portátil abierto con batería en primer plano y dos turbinas vinculadas por tubos térmicos. */
export function portatil({ cool = 0, mem = 1, disco = 0, extra = 0 } = {}) {
    return lienzo(
        trazo("M70 441L308 327L669 453L434 563Z", "#929a91", 0) +
            grupo(
                "matrix(1 .29 -.2 1 329 21)",
                caja(0, 0, 365, 252, gris, 10, 5) +
                    caja(10, 10, 345, 228, tinta, 5) +
                    caja(18, 18, 329, 211, oscuro, 3) +
                    trazo("M61 228L200 19H270L135 228Z", "#535a56", 0) +
                    caja(150, 88, 64, 56, verde, 6, 4) +
                    caja(164, 101, 7, 15, tinta) +
                    caja(193, 101, 7, 15, tinta) +
                    trazo("M170 126L178 132H187L195 126", "none", 4) +
                    aro(180, 6, 2, tinta, 0)
            ) +
            trazo("M85 422V441L450 547L644 397V377Z", gris, 4) +
            grupo(
                "matrix(1 .29 -.65 .5 280 272)",
                caja(0, 0, 365, 300, blanco, 6, 5) +
                    caja(12, 13, 341, 274, "#557065", 5, 3) +
                    serie(16, (i) => caja(20 + i * 20, 141, 14, 12, oscuro)) +
                    caja(30, 167, 305, 110, oscuro, 4, 4) +
                    serie(4, (i) => caja(37 + i * 74, 175, 69, 94, tinta, 4)) +
                    trazo("M185 192L165 225H181L177 251L201 214H184L194 192Z", blanco) +
                    caja(113, 31, 75, 55, gris) +
                    caja(201, 37, 42, 38, gris) +
                    serie(2, (i) => trazo(`M62 ${33 + i * 20}H91l22 20h128l21 -20H308`, "none", 14, naranja)) +
                    (cool ? rejilla(23, 25, 14, 88) + rejilla(260, 25, 14, 88) : fan(64, 69, 47) + fan(300, 69, 47)) +
                    (mem
                        ? grupo("translate(100 99) scale(.65)", ram(0, 0))
                        : serie(4, (i) => caja(107 + i * 25, 95, 20, 29, tinta))) +
                    (disco === 0 || extra === 1 ? caja(230, 120, 94, 16, verde) + rejilla(241, 123, 8, 9) : "")
            )
    );
}

/** Ilustraciones de detalle para el catálogo, las lecturas y la mesa de montaje. */
export function pieza(id) {
    switch (id) {
        case "cpu":
            return grupo("translate(88 25) scale(1.35)", cpu(0, 0));
        case "gpu":
            return grafica(55, 48);
        case "ram":
            return ram(50, 44) + ram(81, 99);
        case "placa":
            return grupo("translate(74 13) scale(.7)", placa());
        case "aio":
            return grupo("translate(43 8)", liquida());
        case "aire":
            return (
                caja(99, 28, 115, 123, gris, 5, 3) +
                rejilla(104, 33, 18, 108) +
                caja(59, 46, 112, 113, gris, 6, 3) +
                fan(115, 103, 50)
            );
        case "pasivo":
            return caja(61, 66, 178, 78, gris) + rejilla(65, 35, 22, 97, 8);
        case "fan":
            return caja(87, 26, 126, 126, gris, 7, 3) + fan(150, 89, 56);
        case "nvme":
            return (
                caja(38, 58, 224, 62, "#55966d", 5, 3) +
                serie(4, (i) => caja(62 + i * 43, 68, 35, 40, oscuro)) +
                aro(47, 89, 6, blanco) +
                rejilla(242, 63, 3, 51)
            );
        case "sata":
            return (
                caja(62, 29, 176, 124, gris, 6, 3) +
                caja(76, 42, 148, 88, blanco) +
                aro(129, 85, 39, gris) +
                aro(129, 85, 11, oscuro) +
                trazo("M207 108L140 75L188 119Z", verde) +
                caja(88, 139, 57, 14, tinta) +
                caja(155, 139, 30, 14, tinta)
            );
        case "fuente":
            return (
                caja(54, 36, 192, 110, oscuro, 4, 3) +
                fan(112, 91, 45, gris) +
                rejilla(75, 54, 14, 73) +
                caja(177, 56, 48, 38, tinta) +
                caja(188, 105, 28, 28, naranja)
            );
        case "bateria":
            return (
                caja(32, 49, 237, 85, oscuro, 6, 3) +
                serie(4, (i) => caja(40 + i * 56, 57, 51, 68, tinta)) +
                trazo("M149 62L130 95H148L143 119L169 84H151L160 62Z", verde)
            );
        case "cables":
            return (
                serie(
                    4,
                    (i) =>
                        trazo(
                            `M70 ${33 + i * 11}C180 ${26 + i * 11} 116 ${109 + i * 11} 218 ${109 + i * 11}`,
                            "none",
                            11,
                            tinta
                        ) +
                        trazo(
                            `M70 ${33 + i * 11}C180 ${26 + i * 11} 116 ${109 + i * 11} 218 ${109 + i * 11}`,
                            "none",
                            6,
                            i === 2 ? naranja : gris
                        )
                ) +
                caja(45, 23, 45, 56, blanco) +
                caja(211, 95, 50, 58, gris) +
                rejilla(221, 102, 5, 41)
            );
        case "enchufe":
            return (
                trazo("M6 98H86", "none", 12) +
                caja(59, 67, 55, 59, gris, 9, 3) +
                caja(114, 77, 30, 10, blanco) +
                caja(114, 106, 30, 10, blanco) +
                caja(212, 39, 78, 106, blanco, 6, 3) +
                caja(229, 71, 10, 30, tinta) +
                caja(260, 71, 10, 30, tinta) +
                aro(249, 115, 7, tinta)
            );
        case "pasta":
            return (
                grupo("translate(90 50) scale(1.05)", cpu(0, 0)) +
                aro(138, 99, 8, gris) +
                grupo(
                    "rotate(-40 162 72)",
                    caja(151, 63, 32, 11, gris) +
                        caja(179, 55, 75, 28, blanco) +
                        caja(201, 55, 20, 28, verde) +
                        caja(254, 63, 16, 11, gris) +
                        caja(270, 54, 6, 29, oscuro)
                )
            );
        case "puertos":
            return (
                caja(20, 49, 260, 80, gris, 4, 3) +
                serie(2, (i) => caja(31, 59 + i * 32, 58, 24, tinta) + caja(34, 61 + i * 32, 52, 8, verde)) +
                trazo("M107 73H174V91L165 103H116L107 91Z", tinta) +
                caja(115, 82, 49, 8, gris) +
                serie(
                    3,
                    (i) => aro(200 + i * 30, 89, 12, [verde, naranja, blanco][i]) + aro(200 + i * 30, 89, 6, tinta)
                )
            );
        case "pantalla":
            return (
                caja(102, 148, 96, 12, gris) +
                caja(136, 114, 28, 35, oscuro) +
                caja(47, 13, 206, 117, blanco, 5, 3) +
                caja(55, 21, 190, 94, oscuro) +
                trazo("M125 43L154 67L125 90M163 90H199", "none", 7, verde)
            );
        case "red":
            return (
                caja(67, 108, 165, 40, gris, 5) +
                rejilla(79, 118, 13, 17) +
                aro(203, 128, 6, verde) +
                trazo("M79 107L64 38M220 107L235 38", "none", 7) +
                serie(3, (i) =>
                    trazo(`M${138 - i * 15} ${84 - i * 16}q${12 + i * 15} ${-12 - 12 * i} ${24 + i * 30} 0`, "none", 6)
                )
            );
        default:
            return (id === "laptop" ? portatil() : torre()).replace("<svg ", '<svg x="34" width="232" height="180" ');
    }
}

/** Superpone el gesto de la acción sin depender del sentido de lectura del texto. */
export function lamina(id, accion = "") {
    const gestos = {
        sacar: "M251 119V32M227 56L251 32L275 56",
        poner: "M251 32V119M227 95L251 119L275 95",
        soltar: "M195 93H136M159 70L136 93L159 116",
        revisar: "M202 119L226 143L276 84",
        abrir: "M100 80H24M47 57L24 80L47 103",
        alinear: "M211 23L186 45M186 24V45H208",
        aflojar: "M221 85A33 33 0 1 0 223 39L218 63M218 63L245 56",
    };
    const d = gestos[accion];
    const brocha = grupo(
        "rotate(33 219 88)",
        caja(212, 1, 18, 83, naranja, 8, 3) +
            caja(196, 64, 50, 24, gris, 3, 3) +
            trazo("M196 88H246L251 137L235 135L229 116L226 135H191Z", "#ffcc73", 3) +
            rejilla(199, 95, 4, 32)
    );
    return lienzo(
        pieza(id) + (d ? trazo(d, "none", 15) + trazo(d, "none", 8, verde) : accion === "limpiar" ? brocha : ""),
        "0 0 300 180"
    );
}
