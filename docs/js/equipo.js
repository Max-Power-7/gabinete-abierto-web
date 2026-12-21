// Las escalas didácticas de capacidad se expresan sobre 100. Los W son reservas de diseño aproximadas.
const procesadores = [
    ["Ryzen 5 5600G", 53, 90, "AM4", 16],
    ["Ryzen 5 5600", 56, 90, "AM4", 0],
    ["Ryzen 7 5700X", 65, 95, "AM4", 0],
    ["Ryzen 5 7600", 72, 90, "AM5", 9],
    ["Ryzen 7 7800X3D", 86, 135, "AM5", 9],
    ["Ryzen 9 9950X", 100, 230, "AM5", 9],
    ["Core i3-12100", 42, 90, "LGA1700", 8],
    ["Core i5-12400F", 56, 120, "LGA1700", 0],
    ["Core i7-14700K", 93, 253, "LGA1700", 11],
    ["Core Ultra 7 265K", 91, 250, "LGA1851", 12],
    ["Ryzen 7 8700G", 76, 90, "AM5", 31],
];
const graficas = [
    ["Integrada", 0, 0],
    ["GTX 1650", 22, 75],
    ["RTX 3060", 45, 170],
    ["RTX 4060", 53, 115],
    ["RTX 4070 SUPER", 78, 220],
    ["RTX 5070", 83, 250],
    ["RTX 5080", 100, 360],
    ["RX 6600", 41, 132],
    ["RX 7800 XT", 76, 263],
    ["RX 9070 XT", 92, 304],
];
const placas = ["AM4 · DDR4", "AM5 · DDR5", "LGA1700 · DDR4", "LGA1700 · DDR5", "LGA1851 · DDR5"];
const base = {
    ram: ["RAM (GB)", [4, 8, 16, 24, 32, 48, 64, 96, 128]],
    disco: ["Unidad principal", ["SSD M.2 NVMe", "SSD SATA", "HDD SATA"]],
    extra: ["Unidad secundaria", ["Ninguna", "SSD M.2 NVMe", "SSD SATA", "HDD SATA"]],
    res: ["Resolución de juego", ["1080p", "1440p", "4K"]],
};
export const campos = {
    torre: {
        cpu: ["Procesador", procesadores.map((p) => p[0])],
        placa: ["Zócalo y placa", placas],
        mem: ["Tipo de memoria", ["DDR4", "DDR5"]],
        gpu: ["Gráficos", graficas.map((p) => p[0])],
        cool: [
            "Refrigeración",
            [
                "Aire de fábrica",
                "Torre de aire",
                "Líquida sellada (AIO)",
                "Disipador pasivo",
                "Sin disipador",
                "Circuito personalizado",
            ],
        ],
        psu: ["Fuente (W)", [300, 400, 450, 500, 550, 600, 650, 700, 750, 850, 1000, 1200]],
        ...base,
    },
    laptop: {
        cpu: ["Procesador móvil", ["Bajo consumo", "Uso general", "Alto rendimiento"]],
        gpu: ["Gráficos móviles", ["Integrados", "Dedicados básicos", "Dedicados medios", "Dedicados avanzados"]],
        mem: ["Instalación de RAM", ["Soldada", "SO-DIMM", "Mixta"]],
        cool: ["Refrigeración", ["Con ventilador", "Pasiva de fábrica"]],
        ...base,
    },
};
export const inicio = {
    torre: { cpu: 3, placa: 1, mem: 1, gpu: 3, cool: 1, psu: 6, ram: 2, disco: 0, extra: 0, res: 0 },
    laptop: { cpu: 1, gpu: 0, mem: 0, cool: 0, ram: 2, disco: 0, extra: 0, res: 0 },
};

/** Solo acepta índices presentes en el catálogo vigente. */
export function restaurar(tipo, guardado) {
    return Object.fromEntries(
        Object.entries(campos[tipo]).map(([k, [, lista]]) => {
            const i = guardado?.[k];
            return [k, Number.isInteger(i) && lista[i] !== undefined ? i : inicio[tipo][k]];
        })
    );
}
/** Traduce la selección a una lista que también se imprime con la guía. */
export function resumen(tipo, c) {
    return Object.entries(campos[tipo])
        .filter(([k]) => k !== "res")
        .map(([k, [titulo, lista]]) => `${titulo}: ${lista[c[k]]}`)
        .join(" · ");
}
/** Comprueba requisitos básicos y compara la capacidad de cada recurso con tres cargas de referencia. */
export function evaluar(tipo, c) {
    const movil = tipo === "laptop";
    const [, indice, consumo, socket, integrada] = procesadores[c.cpu];
    const [, video, vatios] = graficas[c.gpu];
    const cpu = movil ? [27, 52, 81][c.cpu] : indice;
    const gpu = movil ? [14, 30, 48, 76][c.gpu] : video || integrada;
    const ram = base.ram[1][c.ram];
    const disco = [100, 70, 22][c.disco];
    const avisos = [];
    const margen = Math.ceil((consumo + vatios + 75) * 1.25);

    // 1. Una incompatibilidad impide presentar como funcional una configuración inviable.
    if (!movil) {
        if (!placas[c.placa].startsWith(socket + " ")) avisos.push(`Este procesador requiere una placa ${socket}.`);
        if (!placas[c.placa].endsWith(campos.torre.mem[1][c.mem]))
            avisos.push("La generación de RAM debe coincidir con la placa elegida.");
        if (!gpu)
            avisos.push(
                "Este procesador no tiene gráficos integrados. Elige una tarjeta dedicada para obtener imagen."
            );
        if (c.cool === 4)
            avisos.push("Falta un disipador. No enciendas la PC hasta instalar refrigeración compatible.");
        if (campos.torre.psu[1][c.psu] < margen)
            avisos.push(
                `La fuente no cubre el margen estimado de ${margen} W. Verifica el mínimo recomendado para tu GPU.`
            );
    }

    // 2. El recurso más ajustado limita cada escenario. El disco interviene en las cargas, no predice cuadros por segundo.
    const recursos = ["CPU", "GPU", "RAM", "Disco"];
    const capacidades = [cpu, gpu, ram, disco];
    const cargas = [
        ["Oficina y navegación", [25, 6, 8, 40]],
        ["Juegos · " + base.res[1][c.res], [60, [54, 78, 110][c.res], 16, 35]],
        ["Edición de video 4K", [85, 65, 32, 80]],
    ];
    const resultados = cargas.map(([nombre, metas]) => {
        const cobertura = metas.map((meta, i) => capacidades[i] / meta);
        const minimo = Math.min(...cobertura);
        return {
            nombre,
            puntos: Math.round(100 * Math.min(1, minimo)),
            limite: recursos[cobertura.indexOf(minimo)],
            metas,
        };
    });
    return { avisos, margen, resultados: avisos.length ? [] : resultados, capacidades };
}
