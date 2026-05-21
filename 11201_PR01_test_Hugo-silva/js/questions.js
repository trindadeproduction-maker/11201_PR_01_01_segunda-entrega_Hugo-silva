// js/questions.js

const QUESTIONS_BANK = [
    // --- FASE 1: BUGGED REALITY ARCADE ---
    {
        id: 1,
        phase: 1,
        phaseTitle: "Bugged Reality Arcade",
        type: "conductual",
        multiplier: 1.0,
        text: "Cuando alguien desacuerda contigo fuertemente en una reunión abierta:",
        options: [
            { text: "Defiendo mi postura inmediatamente con argumentos firmes.", scores: { dominante: 2, competitivo: 1 } },
            { text: "Escucho en silencio y busco un punto intermedio al finalizar.", scores: { mediador: 2, conciliador: 1 } },
            { text: "Prefiero no confrontar en público y dejar pasar el tema.", scores: { evitativo: 2 } },
            { text: "Propongo abrir un espacio de co-diseño para integrar ambas ideas.", scores: { colaborativo: 2 } }
        ]
    },
    {
        id: 2,
        phase: 1,
        phaseTitle: "Bugged Reality Arcade",
        type: "situacional",
        timed: true,
        multiplier: 1.5,
        text: "Un compañero de tu mismo nivel critica duramente la calidad de tu trabajo frente al equipo:",
        options: [
            { text: "Le respondo directamente en el momento exigiendo respeto.", scores: { dominante: 2, competitivo: 2 } },
            { text: "Mantengo la calma y pido hablar con él en privado más tarde.", scores: { mediador: 2 } },
            { text: "Intento profundizar en su crítica para ver si tiene puntos válidos.", scores: { colaborativo: 2, conciliador: 1 } },
            { text: "Cambio de tema rápidamente para evitar que la tensión escale.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 3,
        phase: 1,
        phaseTitle: "Bugged Reality Arcade",
        type: "conductual",
        multiplier: 1.0,
        text: "En la gestión cotidiana de proyectos, ¿qué situación suele molestarte más?",
        options: [
            { text: "La pérdida de tiempo por debates interminables que retrasan la ejecución.", scores: { competitivo: 2, dominante: 1 } },
            { text: "La falta de empatía o un ambiente de trabajo hostil e individualista.", scores: { conciliador: 2 } },
            { text: "La resistencia a colaborar de forma abierta compartiendo información.", scores: { colaborativo: 2 } },
            { text: "La confrontación innecesaria por detalles sin importancia real.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 4,
        phase: 1,
        phaseTitle: "Bugged Reality Arcade",
        type: "situacional",
        timed: true,
        multiplier: 1.5,
        text: "El equipo está estancado dividiéndose al 50% entre dos soluciones técnicas incompatibles. Tú:",
        options: [
            { text: "Tomo la iniciativa, expongo los pros/contras y empujo la decisión que considero más eficiente.", scores: { dominante: 2, competitivo: 1 } },
            { text: "Actúo como facilitador neutral, buscando un terreno común que mitigue la fricción.", scores: { mediador: 2 } },
            { text: "Sugiero un taller dinámico para fusionar lo mejor de ambas propuestas en una nueva.", scores: { colaborativo: 2 } },
            { text: "Me alineo con la opción que decida la mayoría para no generar más debate.", scores: { evitativo: 1, conciliador: 1 } }
        ]
    },

    // --- FASE 2: COFFEE-FUELED DIPLOMACY ---
    {
        id: 5,
        phase: 2,
        phaseTitle: "Coffee-Fueled Diplomacy",
        type: "situacional",
        timed: true,
        multiplier: 1.2,
        text: "Cuando el proyecto se atrasa por causas externas y todos te reclaman resultados:",
        options: [
            { text: "Aumento la presión para recuperar tiempo y mantengo el foco en la entrega.", scores: { dominante: 2, competitivo: 1 } },
            { text: "Reúno al equipo para normalizar la tensión y alinear expectativas.", scores: { mediador: 2, conciliador: 1 } },
            { text: "Analizo el origen de los retrasos sin reaccionar emocionalmente.", scores: { colaborativo: 1, evitativo: 1 } },
            { text: "Busco una salida rápida y evito prolongar el malestar.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 6,
        phase: 2,
        phaseTitle: "Coffee-Fueled Diplomacy",
        type: "situacional",
        multiplier: 1.0,
        text: "Si un colega te interrumpe constantemente en tus entregas:",
        options: [
            { text: "Le digo claramente que debe respetar mis tiempos y prioridades.", scores: { dominante: 2 } },
            { text: "Le explico mis límites y busco acordar un mejor proceso de trabajo.", scores: { mediador: 2, colaborativo: 1 } },
            { text: "Lo dejo pasar para no crear tensión innecesaria.", scores: { evitativo: 2 } },
            { text: "Pido ayuda a un superior para establecer reglas más claras.", scores: { conciliador: 1, competitivo: 1 } }
        ]
    },
    {
        id: 7,
        phase: 2,
        phaseTitle: "Coffee-Fueled Diplomacy",
        type: "situacional",
        timed: true,
        multiplier: 1.3,
        text: "Ante una crítica inesperada frente a clientes, tu primera reacción suele ser:",
        options: [
            { text: "Responder con datos y cerrar la discusión profesionalmente.", scores: { competitivo: 2, dominante: 1 } },
            { text: "Pedir un momento y dialogar luego para reducir la carga emocional.", scores: { mediador: 2 } },
            { text: "Escuchar sin defenderte y ajustar el mensaje si conviene.", scores: { colaborativo: 2 } },
            { text: "No responder para evitar escalar la situación.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 8,
        phase: 2,
        phaseTitle: "Coffee-Fueled Diplomacy",
        type: "situacional",
        multiplier: 1.0,
        text: "Cuando debes entregar una mala noticia al equipo:",
        options: [
            { text: "Lo hago de forma directa y asumo la responsabilidad de la decisión.", scores: { dominante: 2 } },
            { text: "Busco un tono conciliador y muestro el plan de acción posterior.", scores: { conciliador: 2 } },
            { text: "Abro el espacio para preguntas y participación en la solución.", scores: { colaborativo: 2 } },
            { text: "Prefiero que alguien más lo comunique si genera demasiada fricción.", scores: { evitativo: 2 } }
        ]
    },

    // --- FASE 3: SILENT PANIC LOBBY ---
    {
        id: 9,
        phase: 3,
        phaseTitle: "Silent Panic Lobby",
        type: "situacional",
        multiplier: 1.4,
        text: "Cuando hay una decisión estratégica urgente y hay opiniones divididas:",
        options: [
            { text: "Decido rápido basándome en datos disponibles y avanzo.", scores: { dominante: 2, competitivo: 1 } },
            { text: "Reúno un pequeño comité para validar el mejor camino.", scores: { mediador: 2 } },
            { text: "Busco el equilibrio entre resultados y riesgo relacional.", scores: { colaborativo: 2 } },
            { text: "Espero más información antes de comprometerme.", scores: { evitativo: 1 } }
        ]
    },
    {
        id: 10,
        phase: 3,
        phaseTitle: "Silent Panic Lobby",
        type: "situacional",
        multiplier: 1.0,
        text: "Si dos líderes solicitan enfoques distintos sobre un mismo problema:",
        options: [
            { text: "Elijo el camino que garantice resultados más rápidos.", scores: { competitivo: 2 } },
            { text: "Busco una propuesta que ambos puedan respaldar.", scores: { mediador: 2 } },
            { text: "Creo una solución que integre ambas perspectivas.", scores: { colaborativo: 2 } },
            { text: "Retraso la decisión hasta que el conflicto baje de intensidad.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 11,
        phase: 3,
        phaseTitle: "Silent Panic Lobby",
        type: "situacional",
        timed: true,
        multiplier: 1.5,
        text: "Cuando debes elegir entre proteger relaciones internas o cumplir un objetivo externo:",
        options: [
            { text: "Priorizo el objetivo externo porque es la métrica más clara.", scores: { competitivo: 2 } },
            { text: "Busco un enfoque que preserve relaciones sin perder avance.", scores: { mediador: 2 } },
            { text: "Escucho a la gente afectada y ajusto para mantener ambos lados.", scores: { colaborativo: 2 } },
            { text: "Dejo la decisión en manos de otra persona más adecuada.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 12,
        phase: 3,
        phaseTitle: "Silent Panic Lobby",
        type: "situacional",
        multiplier: 1.0,
        text: "Si tienes que priorizar entre velocidad de entrega y cuidado de procesos:",
        options: [
            { text: "Avanzo rápido y ajusto sobre la marcha si es necesario.", scores: { dominante: 2, competitivo: 1 } },
            { text: "Balanceo con checkpoints para asegurar calidad y ritmo.", scores: { colaborativo: 2 } },
            { text: "Aseguro primero el proceso y acepto un ritmo más lento.", scores: { conciliador: 1, evitativo: 1 } },
            { text: "Consulto al equipo antes de tomar la decisión final.", scores: { mediador: 2 } }
        ]
    },

    // --- FASE 4: GROUP CHAT DUNGEON ---
    {
        id: 13,
        phase: 4,
        phaseTitle: "Group Chat Dungeon",
        type: "situacional",
        multiplier: 1.2,
        text: "Si un equipo no comparte información clave y eso pone en riesgo el proyecto:",
        options: [
            { text: "Exijo transparencia inmediata y establezco canales claros.", scores: { dominante: 2 } },
            { text: "Facilito una reunión para alinear responsabilidades.", scores: { mediador: 2 } },
            { text: "Busco apoyo de aliados para reconstruir la confianza.", scores: { colaborativo: 2 } },
            { text: "Prefiero no intervenir hasta entender el contexto completo.", scores: { evitativo: 1 } }
        ]
    },
    {
        id: 14,
        phase: 4,
        phaseTitle: "Group Chat Dungeon",
        type: "situacional",
        multiplier: 1.0,
        text: "Cuando presento una propuesta controversial al equipo:",
        options: [
            { text: "Voy directo al punto y defiendo la propuesta con firmeza.", scores: { competitivo: 2 } },
            { text: "Escucho objeciones y ajusto el mensaje en tiempo real.", scores: { mediador: 2, conciliador: 1 } },
            { text: "Enfatizo los beneficios colaborativos para generar adhesión.", scores: { colaborativo: 2 } },
            { text: "Dejo espacio para que otros propongan alternativas.", scores: { evitativo: 1 } }
        ]
    },
    {
        id: 15,
        phase: 4,
        phaseTitle: "Group Chat Dungeon",
        type: "situacional",
        multiplier: 1.0,
        text: "Ante una retroalimentación negativa que no es constructiva:",
        options: [
            { text: "Respondos con claridad y le propongo cambiar el tono.", scores: { dominante: 2 } },
            { text: "Pregunto por ejemplos concretos y busco extraer valor.", scores: { mediador: 2 } },
            { text: "Intuyo qué necesita la otra persona y ajusto mi postura.", scores: { conciliador: 2 } },
            { text: "No le doy importancia y sigo con mi plan.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 16,
        phase: 4,
        phaseTitle: "Group Chat Dungeon",
        type: "situacional",
        multiplier: 1.3,
        text: "Si estás negociando recursos limitados entre áreas:",
        options: [
            { text: "Defiendo mi posición con argumentos de negocio fuertes.", scores: { competitivo: 2 } },
            { text: "Busco un acuerdo equilibrado que reduzca el impacto negativo.", scores: { mediador: 2 } },
            { text: "Apuesto por una solución colaborativa que compartamos.", scores: { colaborativo: 2 } },
            { text: "Me adapto a la decisión mayoritaria para no escalar.", scores: { evitativo: 2 } }
        ]
    },

    // --- FASE 5: DEADLINE DRIFT ZONE ---
    {
        id: 17,
        phase: 5,
        phaseTitle: "Deadline Drift Zone",
        type: "situacional",
        multiplier: 1.4,
        text: "Cuando un equipo entra en conflicto:",
        options: [
            { text: "Asumo liderazgo rápidamente.", scores: { dominante: 2, competitivo: 1 } },
            { text: "Intento coordinar diálogo.", scores: { mediador: 2 } },
            { text: "Analizo causas.", scores: { colaborativo: 1 } },
            { text: "Espero que se estabilice.", scores: { evitativo: 1 } }
        ]
    },
    {
        id: 18,
        phase: 5,
        phaseTitle: "Deadline Drift Zone",
        type: "situacional",
        multiplier: 1.0,
        text: "Cuando otras personas dudan:",
        options: [
            { text: "Evito decidir.", scores: { evitativo: 2 } },
            { text: "Me cuesta intervenir.", scores: { conciliador: 1 } },
            { text: "Depende del contexto.", scores: { mediador: 2 } },
            { text: "Intento ayudar.", scores: { colaborativo: 1 } }
        ]
    },
    {
        id: 19,
        phase: 5,
        phaseTitle: "Deadline Drift Zone",
        type: "situacional",
        multiplier: 1.2,
        text: "Cuando debes tomar decisiones difíciles:",
        options: [
            { text: "Priorizo resultados.", scores: { competitivo: 2 } },
            { text: "Considero impacto emocional.", scores: { conciliador: 2 } },
            { text: "Busco equilibrio.", scores: { mediador: 2 } },
            { text: "Intento minimizar tensión.", scores: { colaborativo: 1 } }
        ]
    },
    {
        id: 20,
        phase: 5,
        phaseTitle: "Deadline Drift Zone",
        type: "situacional",
        multiplier: 1.3,
        text: "¿Qué describes mejor tu liderazgo?",
        options: [
            { text: "Directo.", scores: { dominante: 2 } },
            { text: "Colaborativo.", scores: { colaborativo: 2 } },
            { text: "Mediador.", scores: { mediador: 2 } },
            { text: "Flexible.", scores: { conciliador: 1 } }
        ]
    },

    // --- FASE 6: ESCENARIOS REALES ---
    {
        id: 21,
        phase: 6,
        phaseTitle: "Emotional Patch Update",
        type: "situacional",
        multiplier: 1.5,
        text: "Escenario 1: Dos personas del equipo dejan de hablarse.",
        options: [
            { text: "Intervengo rápidamente.", scores: { dominante: 2, mediador: 1 } },
            { text: "Intento mediar.", scores: { mediador: 2 } },
            { text: "Analizo origen del problema.", scores: { colaborativo: 2 } },
            { text: "Espero que lo resuelvan.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 22,
        phase: 6,
        phaseTitle: "Emotional Patch Update",
        type: "situacional",
        multiplier: 1.5,
        text: "Escenario 2: Un compañero critica duramente tu trabajo en público.",
        options: [
            { text: "Respondo directamente.", scores: { dominante: 2 } },
            { text: "Mantengo calma y hablo después.", scores: { conciliador: 2 } },
            { text: "Intento entender motivación.", scores: { mediador: 2 } },
            { text: "Evito escalar conflicto.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 23,
        phase: 6,
        phaseTitle: "Emotional Patch Update",
        type: "situacional",
        multiplier: 1.5,
        text: "Escenario 3: Tu equipo está dividido en dos posturas opuestas.",
        options: [
            { text: "Tomo decisión rápidamente.", scores: { dominante: 2 } },
            { text: "Intento unir perspectivas.", scores: { mediador: 2 } },
            { text: "Busco consenso.", scores: { colaborativo: 2 } },
            { text: "Intento reducir tensión general.", scores: { conciliador: 1 } }
        ]
    },
    {
        id: 24,
        phase: 6,
        phaseTitle: "Emotional Patch Update",
        type: "situacional",
        multiplier: 1.5,
        text: "Escenario 4: Debes negociar recursos limitados entre equipos.",
        options: [
            { text: "Defiendo fuertemente mi posición.", scores: { dominante: 2, competitivo: 1 } },
            { text: "Busco equilibrio justo.", scores: { mediador: 2 } },
            { text: "Intento colaborar.", scores: { colaborativo: 2 } },
            { text: "Prefiero evitar confrontación directa.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 25,
        phase: 5,
        phaseTitle: "Deadline Drift Zone",
        type: "situacional",
        multiplier: 1.2,
        text: "Cuando debes tomar decisiones difíciles:",
        options: [
            { text: "Priorizo resultados.", scores: { competitivo: 2 } },
            { text: "Considero impacto emocional.", scores: { conciliador: 2 } },
            { text: "Busco equilibrio.", scores: { mediador: 2 } },
            { text: "Intento minimizar tensión.", scores: { colaborativo: 1 } }
        ]
    },
    {
        id: 26,
        phase: 5,
        phaseTitle: "Deadline Drift Zone",
        type: "situacional",
        multiplier: 1.2,
        text: "¿Qué describes mejor tu liderazgo?",
        options: [
            { text: "Directo.", scores: { dominante: 2 } },
            { text: "Colaborativo.", scores: { colaborativo: 2 } },
            { text: "Mediador.", scores: { mediador: 2 } },
            { text: "Flexible.", scores: { conciliador: 1 } }
        ]
    },

    // --- FASE 7: THE MISCOMMUNICATION TRIALS ---
    {
        id: 27,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P27: Puedo enfrentar conflictos directamente sin demasiada incomodidad.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 28,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P28: Prefiero evitar confrontaciones siempre que sea posible.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 29,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P29: Intento comprender ambas partes antes de actuar.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 30,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P30: Suelo priorizar defender mi postura rápidamente.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 31,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P31: Busco soluciones donde todos ganen.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 32,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P32: Normalmente priorizo resultados antes que consenso.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 33,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P33: La tensión interpersonal me desgasta bastante.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 34,
        phase: 7,
        phaseTitle: "The Miscommunication Trials",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P34: Puedo gestionar tensión social durante mucho tiempo.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 35,
        phase: 7,
        phaseTitle: "Preguntas Espejo",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P35: Tiendo a tomar control cuando existe conflicto.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 36,
        phase: 7,
        phaseTitle: "Preguntas Espejo",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P36: Prefiero que otras personas lideren situaciones tensas.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 37,
        phase: 7,
        phaseTitle: "Preguntas Espejo",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P37: Me siento cómodo negociando desacuerdos difíciles.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },
    {
        id: 38,
        phase: 7,
        phaseTitle: "Preguntas Espejo",
        type: "espejo_control",
        multiplier: 2.0,
        text: "P38: Intento terminar conversaciones tensas lo antes posible.",
        options: [
            { text: " Nada parecido a mí", value: 1, scores: {} },
            { text: " Poco parecido", value: 2, scores: {} },
            { text: " Depende", value: 3, scores: {} },
            { text: " Bastante parecido", value: 4, scores: {} },
            { text: " Me representa muchísimo", value: 5, scores: {} }
        ]
    },

    // --- FASE 8: LAST-MINUTE LEGEND RUN ---
    {
        id: 39,
        phase: 8,
        phaseTitle: "Last-Minute Legend Run",
        type: "situacional",
        multiplier: 1.2,
        text: "Al cerrar un conflicto, tu prioridad suele ser:",
        options: [
            { text: "Dejar un aprendizaje claro para el equipo.", scores: { mediador: 1, colaborativo: 1 } },
            { text: "Restablecer el clima lo más rápido posible.", scores: { conciliador: 2 } },
            { text: "Asegurar que la solución sea operativa.", scores: { competitivo: 2 } },
            { text: "Asignar responsabilidades claras y controlar la ejecución.", scores: { dominante: 2 } }
        ]
    },
    {
        id: 40,
        phase: 8,
        phaseTitle: "Cierre y Validación",
        type: "situacional",
        multiplier: 1.0,
        text: "Cuando alguien reacciona mal a tu propuesta, sueles:",
        options: [
            { text: "Mantener mi postura y argumentar mejor.", scores: { dominante: 2 } },
            { text: "Buscar un ajuste para reducir la fricción.", scores: { mediador: 2 } },
            { text: "Aceptarla si el equipo lo necesita.", scores: { conciliador: 1 } },
            { text: "Evitar mayor discusión y avanzar en otro frente.", scores: { evitativo: 2 } }
        ]
    },
    {
        id: 41,
        phase: 8,
        phaseTitle: "Cierre y Validación",
        type: "situacional",
        multiplier: 1.0,
        text: "Si detectas que un problema volverá a repetirse, tu siguiente paso es:",
        options: [
            { text: "Implementar controles más estrictos inmediatamente.", scores: { dominante: 2 } },
            { text: "Convocar a los afectados para co-crear una solución.", scores: { colaborativo: 2 } },
            { text: "Reforzar normas sin entrar en debates.", scores: { competitivo: 1 } },
            { text: "Observar antes de actuar para no precipitarme.", scores: { evitativo: 1 } }
        ]
    },
    {
        id: 42,
        phase: 8,
        phaseTitle: "Cierre y Validación",
        type: "situacional",
        multiplier: 1.2,
        text: "En equipos multidisciplinares, tu mejor aporte suele ser:",
        options: [
            { text: "Establecer dirección clara y metas precisas.", scores: { dominante: 2 } },
            { text: "Facilitar el entendimiento y el acuerdo entre áreas.", scores: { mediador: 2 } },
            { text: "Promover la cooperación entre diferentes visiones.", scores: { colaborativo: 2 } },
            { text: "Cuidar el clima para que el equipo no se estrese.", scores: { conciliador: 1 } }
        ]
    }
];

// Mapeo detallado de contenidos textuales profesionales por arquetipo para el Dashboard
const ARCHETYPES_CONTENT = {
    mediador: {
        title: "Mediador Estratégico",
        skills: ["Escucha Activa Neutral", "Facilitación de Consensos", "Diplomacia Corporativa", "Desescalada de Tensiones"],
        cvParagraph: "Profesional con alta competencia en diplomacia interna y resolución pacífica de conflictos. Destaca por su neutralidad metodológica y su habilidad para transformar disputas interpersonales en acuerdos constructivos, salvaguardando la cohesión grupal y el rendimiento operativo bajo presión.",
        linkedinBadge: "🥈 Certificación ConflictSync: Mediador Estratégico",
        profileMatchImage: "img/profile-match-mediador.svg",
        profileMatchAlt: "Imagen de perfil mediador inspirado en figuras diplomáticas",
        profileMatchQuote: "La diplomacia es el arte de conducir a otros hacia soluciones aceptables sin perder la calma.",
        profileMatchCaption: "Perfil inspirado en liderazgo sereno estilo Jean-Luc Picard, capaz de unir posturas distintas con autoridad tranquila."
    },
    competitivo: {
        title: "Impulsor Competitivo",
        skills: ["Orientación a Resultados", "Negociación Basada en Intereses", "Enfoque de Objetivos", "Pensamiento Crítico"],
        cvParagraph: "Perfil ejecutivo orientado firmemente a la maximización de resultados de negocio y eficiencia técnica. Afronta los desafíos organizacionales con asertividad, priorizando el cumplimiento de hitos críticos y defendiendo posturas estratégicas basadas en datos rigurosos.",
        linkedinBadge: "⚡ Certificación ConflictSync: Impulsor Competitivo",
        profileMatchImage: "img/profile-match-competitivo.svg",
        profileMatchAlt: "Imagen de perfil competitivo inspirado en un estratega audaz",
        profileMatchQuote: "El progreso no espera; quien toma la iniciativa define la dirección del juego.",
        profileMatchCaption: "Perfil inspirado en un estratega audaz tipo Tony Stark, con capacidad para liderar bajo presión y actuar con claridad."
    },
    colaborativo: {
        title: "Coordinador Colaborativo",
        skills: ["Co-diseño Organizacional", "Sinergia Transversal", "Resolución Integrativa", "Innovación Colectiva"],
        cvParagraph: "Estratega relacional enfocado en el co-diseño de soluciones integrales a largo plazo. Excelente habilidad para unir visiones divergentes y catalizar la inteligencia colectiva, garantizando que cada parte involucrada aporte valor sustancial al ecosistema operativo.",
        linkedinBadge: "🤝 Certificación ConflictSync: Coordinador Colaborativo",
        profileMatchImage: "img/profile-match-colaborativo.svg",
        profileMatchAlt: "Imagen de perfil colaborativo inspirado en un líder integrador",
        profileMatchQuote: "Cuando todos empujan en la misma dirección, la visión se convierte en resultado sostenible.",
        profileMatchCaption: "Perfil inspirado en un mentor unificador tipo Profesor X, experto en alinear talento e ideas."
    },
    conciliador: {
        title: "Facilitador Conciliador",
        skills: ["Empatía Orgánica", "Soporte Relacional", "Construcción de Confianza", "Gestión del Clima Laboral"],
        cvParagraph: "Especialista en desarrollo humano y mantenimiento de climas laborales óptimos. Prioriza la armonía y salud psicológica de los equipos como pilar fundamental de la productividad, minimizando fricciones destructivas mediante un soporte empático y asertivo.",
        linkedinBadge: "🌱 Certificación ConflictSync: Facilitador Conciliador",
        profileMatchImage: "img/profile-match-conciliador.svg",
        profileMatchAlt: "Imagen de perfil conciliador inspirado en un mentor empático",
        profileMatchQuote: "La armonía surge cuando la escucha se convierte en acción compartida.",
        profileMatchCaption: "Perfil inspirado en un sabio como Uncle Iroh, que guía con calma y empatía."
    },
    dominante: {
        title: "Líder Dominante Asertivo",
        skills: ["Toma de Decisiones Críticas", "Liderazgo Directivo", "Afrontamiento de Riesgos", "Gestión de Crisis"],
        cvParagraph: "Líder resolutivo capacitado para ejercer control firme y dirección estratégica en escenarios de alta volatilidad o crisis. Destaca por su velocidad de respuesta conductual, asumiendo la responsabilidad integral de decisiones complejas en plazos reducidos.",
        linkedinBadge: "👑 Certificación ConflictSync: Líder Dominante Asertivo",
        profileMatchImage: "img/profile-match-dominante.svg",
        profileMatchAlt: "Imagen de perfil dominante inspirado en un comandante decisivo",
        profileMatchQuote: "La verdad se construye actuando con convicción cuando el riesgo y la oportunidad se encuentran.",
        profileMatchCaption: "Perfil inspirado en Morpheus, un líder que impulsa decisiones estratégicas en momentos críticos."
    },
    evitativo: {
        title: "Analista Mitigador (Evitativo)",
        skills: ["Mitigación de Riesgos Relacionales", "Prudencia Estratégica", "Preservación de Foco", "Paciencia Operativa"],
        cvParagraph: "Profesional enfocado en la prevención proactiva de fricciones innecesarias. Utiliza la prudencia analítica y la distancia estratégica para evitar confrontaciones reactivas en el equipo, preservando el foco de atención hacia los entregables principales del negocio.",
        linkedinBadge: "🛡️ Certificación ConflictSync: Analista Mitigador",
        profileMatchImage: "img/profile-match-evitativo.svg",
        profileMatchAlt: "Imagen de perfil evitativo inspirado en un estratega reservado",
        profileMatchQuote: "La serenidad en la reflexión permite tomar decisiones sin precipitación.",
        profileMatchCaption: "Perfil inspirado en personajes reservados como Rei Ayanami: eficiente, analítico y estratégico."
    }
};