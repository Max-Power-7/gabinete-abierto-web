/** Construye cada guía en orden físico; cada paso tiene una pieza y un gesto propios. */
export function pasos(tipo, c, modo) {
    const armado = modo === "armado",
        profundo = modo === "desarme",
        movil = tipo === "laptop";
    const lista = [];
    /** Conserva juntos el dibujo, la instrucción y los límites de seguridad. */
    function paso(id, accion, titulo, texto, alerta = "") {
        lista.push({ id, accion, titulo, texto, alerta });
    }
    const discos = [c.disco, c.extra - 1].filter((i) => i >= 0);
    const aio = c.cool === 2;
    const disipador = ["aire", "aire", "aio", "pasivo"][c.cool];
    paso(
        "enchufe",
        "soltar",
        "Prepara una mesa sin energía",
        `Ten a mano manuales, destornillador adecuado, bandejas y protección antiestática. Trabaja sobre una mesa firme sin alfombra. ${armado ? "Mantén la fuente desenchufada." : "Respalda tus datos. Apaga por completo, desconecta la corriente y los periféricos. Deja enfriar el equipo."} ${movil ? "Retira el cargador." : "Pon el interruptor de la fuente en 0. Con el cable fuera, mantén pulsado el botón de encendido unos segundos."}`,
        "Nunca abras la fuente ni el adaptador. Si hay líquido, olor a quemado o daños, detente y busca servicio técnico."
    );
    if (!movil && c.cool === 5) {
        paso(
            "aio",
            "",
            "Circuito personalizado: detente aquí",
            "Identifica el depósito, los bloques y la válvula en el esquema original. El orden de aislamiento y drenaje depende del recorrido real.",
            "No desconectes tubos ni desmontes piezas. Solicita la intervención de quien instaló el circuito."
        );
        return lista;
    }
    paso(
        movil ? "laptop" : "gabinete",
        "abrir",
        movil ? "Revisa el manual antes de abrir" : "Retira el panel lateral",
        movil
            ? "Busca el manual de servicio de tu variante exacta. Si exige desactivar la batería desde el firmware, sigue su secuencia antes de abrir. Retira la batería externa si corresponde. Mapea tornillos por longitud; usa una púa plástica solo en los puntos indicados."
            : "Apoya el chasis de modo estable. Sujeta el panel con una mano, quita sus tornillos o libera sus cierres y sepáralo en el sentido del manual. Deja el vidrio sobre una superficie acolchada. Toma fotos del interior y de cada cable.",
        movil
            ? "Sin manual o con carcasa deformada, no abras el equipo."
            : "Usa protección ESD y manipula las tarjetas por los bordes."
    );
    if (movil) {
        paso(
            "bateria",
            "soltar",
            "Aísla la batería interna",
            "Ubica el conector según el manual. Si el fabricante lo permite, desconecta con herramienta plástica en el sentido indicado y completa la descarga residual prescrita. Evita tocar las celdas.",
            "Si hay hinchazón, resistencia o no puedes aislarla con seguridad, detente. No pinches, dobles ni hagas palanca sobre la batería."
        );
        paso(
            c.cool ? "pasivo" : "fan",
            "limpiar",
            c.cool ? "Despeja las vías térmicas" : "Limpia las turbinas",
            c.cool
                ? "Retira polvo superficial con una brocha antiestática sin separar el conjunto térmico."
                : "Inmoviliza el centro de cada turbina. Con el bote vertical usa ráfagas cortas y suaves hacia la salida. No desmontes tubos ni el bloque compartido."
        );
        if (c.mem === 0)
            paso(
                "ram",
                "revisar",
                "Reconoce la memoria soldada",
                "Deja los chips en su lugar. Retira polvo superficial sin frotar los componentes."
            );
        else
            paso(
                "ram",
                profundo ? "sacar" : "limpiar",
                "Revisa el módulo SO-DIMM",
                profundo
                    ? "En el módulo extraíble separa las dos pestañas laterales, deja que se incline y deslízalo por los bordes. Guárdalo en bolsa ESD. Deja intacta cualquier memoria soldada."
                    : "Despeja el polvo sin soltar el módulo ni tocar los contactos."
            );
    } else if (armado) {
        paso(
            "placa",
            "revisar",
            "Prepara la placa fuera del gabinete",
            "Apóyala sobre su caja de cartón. Comprueba CPU, versión de BIOS, memoria y soporte de refrigeración. Compara los agujeros de montaje con los separadores del chasis y retira los sobrantes."
        );
        paso(
            "cpu",
            "alinear",
            "Alinea el procesador",
            "Abre el mecanismo del zócalo. Sujeta la CPU por los bordes, alinea triángulo y muescas con las marcas del manual y deposítala sin presión. Cierra el mecanismo y guarda la tapa protectora.",
            "Nunca toques los contactos ni empujes el procesador para que entre."
        );
        paso(
            "ram",
            "poner",
            "Instala la RAM",
            "Consulta los bancos para tu número de módulos; con dos suelen ser A2 y B2. Abre los seguros móviles, alinea la muesca y presiona ambos extremos hasta el cierre completo."
        );
    } else {
        paso(
            "fan",
            "limpiar",
            "Filtros y ventiladores",
            "Retira los filtros siguiendo sus guías. Usa una brocha antiestática. Sujeta el centro de cada ventilador y aplica aire para electrónica con el bote vertical, en ráfagas cortas a la distancia indicada por el fabricante.",
            "Evita aspiradoras domésticas, líquidos y hacer girar las aspas con aire."
        );
        if (c.gpu)
            paso(
                "gpu",
                profundo ? "sacar" : "limpiar",
                profundo ? "Libera la tarjeta gráfica" : "Limpia la gráfica",
                profundo
                    ? "Sostén su peso. Libera las pestañas de alimentación, quita el soporte y los tornillos traseros. Acciona el seguro PCIe según el manual y extrae la tarjeta perpendicular a la placa. Inmoviliza los ventiladores, retira polvo de las aletas y apóyala sobre material ESD."
                    : "Con la tarjeta sujeta, inmoviliza cada ventilador y despeja las aletas con aire suave. No retires la carcasa ni las almohadillas."
            );
        if (profundo)
            paso(
                "cables",
                "soltar",
                "Etiqueta las conexiones",
                "Fotografía ambos extremos. Suelta ATX, EPS, panel frontal, USB, audio y ventiladores del chasis por sus carcasas. Libera las pestañas primero. Evita tirar de los conductores."
            );
    }

    // Se distinguen las dos unidades aun cuando sean del mismo tipo.
    discos.forEach((unidad, i) => {
        const m2 = unidad === 0;
        if (armado && !m2) return;
        const nombre = (i ? "Secundaria" : "Principal") + " · " + ["SSD M.2", "SSD SATA", "HDD SATA"][unidad];
        paso(
            m2 ? "nvme" : "sata",
            armado ? "poner" : profundo ? "sacar" : "limpiar",
            nombre,
            armado
                ? "Retira la cubierta M.2 si existe. Ajusta el separador a la longitud, inserta el SSD inclinado según el manual y bájalo hasta el seguro. Retira solo el protector de la almohadilla nueva antes de reponer la cubierta."
                : profundo
                  ? m2
                      ? "Retira la cubierta térmica sin romper la almohadilla. Libera el tornillo o clip, deja subir el módulo y extráelo en su mismo ángulo por los bordes. Elimina el polvo superficial."
                      : "Libera el conector o la cinta según el manual. Sujeta la unidad, quita los anclajes y desliza la bandeja. Limpia el exterior en seco. No abras el disco ni tapes sus respiraderos."
                  : "Retira polvo exterior con brocha ESD. Deja los conectores, la cubierta y los sellos en su sitio.",
            movil ? "Solo manipula unidades extraíbles identificadas en el manual. Evita forzar los cables planos." : ""
        );
    });
    if (movil) {
        paso(
            "laptop",
            "poner",
            "Cierra la laptop",
            `${profundo ? "Repón cada unidad y módulo en el mismo ángulo y verifica seguros y cubiertas. " : ""}Comprueba las cintas. Reconecta la batería al final según el manual. Encaja la base y devuelve cada tornillo a su posición original. Solo entonces conecta el cargador y verifica memoria, discos y temperaturas.`
        );
        return lista;
    }
    if (armado) {
        paso(
            "gabinete",
            "poner",
            "Fija la placa madre",
            "Instala la chapa de puertos si va separada. Presenta la placa sobre los separadores correctos y alinea los puertos traseros. Inicia todos los tornillos antes de apretarlos suavemente. Prepara antes la placa trasera del disipador si quedaría inaccesible."
        );
        paso(
            "fuente",
            "poner",
            "Monta la fuente",
            "Orienta su toma de aire hacia una abertura libre y filtrada. Atorníllala al chasis. Pasa ATX de 24 pines y EPS de CPU por las aberturas y conecta hasta que traben.",
            "Usa solo los cables aprobados para esta fuente. No confundas PCIe con EPS."
        );
        discos.forEach((u, i) => {
            if (u)
                paso(
                    "sata",
                    "poner",
                    `Monta ${i ? "la unidad secundaria" : "la unidad principal"} SATA`,
                    "Atornilla la unidad a su bandeja sin vibraciones. Conecta el cable de datos a la placa y la alimentación a la fuente, respetando ambas llaves en L."
                );
        });
        if (!disipador) {
            paso(
                "cpu",
                "",
                "Falta refrigeración",
                "Elige un disipador compatible en el simulador para continuar el montaje.",
                "No enciendas esta configuración."
            );
            return lista;
        }
    }
    if (disipador && !armado) {
        paso(
            disipador,
            "limpiar",
            aio ? "Despeja el radiador" : "Limpia las aletas",
            aio
                ? "Revisa uniones y mangueras sin moverlas. Si todo está seco, inmoviliza los ventiladores y expulsa el polvo del radiador con aire suave. Nunca abras el circuito."
                : "Inmoviliza el ventilador si lo hay. Usa una brocha ESD para soltar pelusas y aire suave para sacarlas entre las aletas. Evita doblarlas.",
            aio ? "Ante una fuga, detente y conserva el equipo sin energía." : ""
        );
        if (profundo) {
            paso(
                disipador,
                "aflojar",
                aio ? "Sujeta el bloque y el radiador" : "Afloja el disipador",
                `${aio ? "Etiqueta y desconecta la bomba y los ventiladores. Mantén el radiador sujeto." : c.cool === 3 ? "Sujeta el bloque pasivo." : "Desconecta CPU_FAN por su ficha."} Sostén la placa trasera, libera los anclajes según su tipo y afloja tornillos en cruz por etapas. Si el manual lo admite, gira unos grados para despegar la pasta antes de levantar sin tirar de la CPU. ${aio ? "Con ayuda, retira el radiador y el bloque juntos, sin tensar tubos." : ""}`,
                "Si se resiste, detente. Solo separa el conjunto si tienes material térmico nuevo."
            );
            paso(
                "pasta",
                "limpiar",
                "Retira la pasta antigua",
                "Con el procesador aún en su zócalo, usa un paño sin pelusa apenas humedecido con alcohol isopropílico de 90 % o más sobre ambas superficies metálicas. No viertas líquido. Espera la evaporación total.",
                "Si encuentras metal líquido o almohadillas especiales, sigue el protocolo del fabricante."
            );
        }
    }
    if (profundo)
        paso(
            "ram",
            "sacar",
            "Extrae los módulos de RAM",
            "Libera las pestañas móviles de cada banco y retira el módulo recto por los extremos. Anota su ranura, quita polvo con aire suave y guarda cada pieza en material ESD. No frotes contactos."
        );
    if (armado) {
        paso(
            "pasta",
            "alinear",
            "Prepara el contacto térmico",
            "Retira la película de la base. Si ya trae pasta aplicada, consérvala y no añadas más. En caso contrario limpia ambas superficies, deja secar y aplica la cantidad y patrón indicados para tu CPU."
        );
        paso(
            disipador,
            "poner",
            aio ? "Instala el AIO sellado" : "Instala el disipador",
            `${aio ? "Fija el radiador con sus tornillos específicos, sin doblar mangueras y con parte del radiador por encima de la bomba. " : ""}Usa el kit del zócalo. Apoya la base uniformemente y aprieta en cruz por etapas hasta el límite prescrito. ${aio ? "Conecta bomba y ventiladores según ambos manuales." : c.cool === 3 ? "Verifica que el bloque admita la potencia de tu CPU y el flujo requerido." : "Conecta el ventilador a CPU_FAN."}`
        );
        if (c.gpu)
            paso(
                "gpu",
                "poner",
                "Inserta la gráfica",
                "Retira las tapas necesarias. Abre el seguro PCIe, alinea la tarjeta con la ranura principal y presiona recto hasta que trabe. Atornilla el soporte. Conecta todos los cables requeridos hasta el fondo sin doblarlos cerca de la ficha."
            );
        paso(
            "cables",
            "poner",
            "Cablea el panel frontal",
            "Sigue el diagrama del manual para encendido, indicadores, USB, audio y ventiladores. Respeta la polaridad de los LED. Comprueba todas las pestañas y aparta los cables de las aspas."
        );
    } else {
        paso(
            "placa",
            profundo ? "sacar" : "limpiar",
            "Placa madre y procesador",
            profundo
                ? "Comprueba que no queden cables ni tarjetas. Con la placa horizontal, retira los tornillos, sujétala por los bordes y sepárala de los puertos traseros. Apóyala sobre una superficie ESD y limpia el polvo con aire suave. Deja la CPU bloqueada en el zócalo."
                : "Limpia el polvo superficial con aire suave. No retires la CPU para limpiar: el zócalo es muy delicado."
        );
        paso(
            "fuente",
            profundo ? "sacar" : "limpiar",
            "Fuente y chasis",
            `${profundo ? "Verifica que todos los cables estén libres. Sostén la fuente, retira solo sus tornillos de montaje al chasis y deslízala hacia fuera. " : ""}Limpia la rejilla solo desde el exterior con una brocha seca, sin introducir herramientas. Retira el polvo del piso del gabinete.`,
            "No retires la cubierta de la fuente, aunque esté desenchufada."
        );
        if (profundo) {
            paso(
                "gabinete",
                "revisar",
                "Desarmado completo",
                "Guarda piezas y tornillos identificados. Para volver a instalar, abre la guía de armado con esta selección, conserva la CPU en su sitio y renueva la pasta si separaste el bloque.",
                "Mantén todo sin energía hasta completar el montaje."
            );
            return lista;
        }
    }
    if (c.cool === 4)
        paso(
            "cpu",
            "",
            "Falta refrigeración",
            "Repón los paneles y consigue un disipador compatible antes de volver a usar el equipo.",
            "Mantén el cable de corriente desconectado."
        );
    else
        paso(
            "gabinete",
            "revisar",
            "Revisión antes de encender",
            "Repón filtros y paneles. Comprueba que no queden tornillos sueltos, cables cerca de aspas ni conectores a medias. Confirma refrigeración y potencia. Solo si todo es compatible conecta pantalla, teclado y corriente. Enciende y comprueba en UEFI la RAM, unidades y temperatura.",
            "Si la temperatura sube rápidamente, hay ruidos extraños u olor a quemado, apaga y desconecta."
        );
    return lista;
}
