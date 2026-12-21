const lineas = {
    buscar: "M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0",
    sonido: "M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",
    silencio: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6",
    luna: "M20.8 14a9 9 0 1 1-11-11A9 9 0 0 0 20.8 14Z",
    sol: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    componentes: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3",
    armado: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
    simulador: "M2 17a10 10 0 1 1 20 0v2H2zM12 16l5-7M6 13h1m5-6v1M5 19h14",
    mantenimiento: "M14 4a6 6 0 0 0-2 7L3 19q-1 3 3 3l8-9a6 6 0 0 0 8-7l-4 4-4-4 4-4q-2 0-4 2Z",
    teoria: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    historia: "M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v6l4 2",
    laptop: "M4 5h16v12H4zM4 17l-3 3h22l-3-3",
    torre: "M2 4h20v13H2zM12 17v4m-4 0h8",
    siguiente: "M9 5l7 7-7 7",
    volver: "M21 12H3m7-7-7 7 7 7",
    cerrar: "M5 5l14 14M19 5 5 19",
    musica: "M3 10v4m4-8v12m5-15v18m5-14v10m4-8v6",
    info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5",
    raton: "M5 10a7 7 0 0 1 14 0v4a7 7 0 0 1-14 0zM12 7v3",
    mano: "M5 4l14 9-7 1-3 7zM16 2l-1 3m5 1-2 2M4 16l-2 2",
    pausa: "M8 5v14m8-14v14",
    play: "M6 3l14 9-14 9z",
    expandir: "M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6",
};
/** Iconos lineales con un grosor uniforme y color heredado del control. */
export function icono(id) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="${lineas[id]}"/></svg>`;
}
