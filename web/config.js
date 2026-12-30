/* TUS MARCAS. Este es el único archivo que tienes que cambiar para usar la app con lo tuyo.
   Café Lluvia, Estudio Arco y Nido son inventadas: bórralas y pon las tuyas con la misma forma.
   La clave corta (cafe, arco, nido) es la que usan también carruseles/marcas.js, el banco y las piezas.
   Después corre `node server.mjs --nuevo` para empezar con la base vacía. */
globalThis.CONFIG = {
  "MARCAS": [
    {
      "k": "cafe",
      "n": "Café Lluvia",
      "at": "@cafelluvia"
    },
    {
      "k": "arco",
      "n": "Estudio Arco",
      "at": "@estudioarco"
    },
    {
      "k": "nido",
      "n": "Nido",
      "at": "@nidoapp"
    }
  ],
  "INICIALES": {
    "cafe": "CL",
    "arco": "EA",
    "nido": "ND"
  },
  "AGENTES": {
    "cafe": "/agente-cafe",
    "arco": "/agente-arco",
    "nido": "/agente-nido"
  },
  "SEMANAS": {
    "cafe": [
      [
        "R",
        "guia"
      ],
      [
        "C",
        "mito"
      ],
      [
        "R",
        "recurso"
      ],
      [
        "C",
        "actualizacion"
      ],
      [
        "R",
        "historia"
      ],
      [
        "C",
        "caso"
      ],
      [
        "R",
        "venta"
      ]
    ],
    "arco": [
      [
        "R",
        "guia"
      ],
      [
        "C",
        "mito"
      ],
      [
        "R",
        "caso"
      ],
      [
        "C",
        "recurso"
      ],
      [
        "R",
        "historia"
      ],
      [
        "C",
        "actualizacion"
      ],
      [
        "R",
        "venta"
      ]
    ],
    "nido": [
      [
        "R",
        "historia"
      ],
      [
        "C",
        "guia"
      ],
      [
        "R",
        "mito"
      ],
      [
        "C",
        "recurso"
      ],
      [
        "R",
        "actualizacion"
      ],
      [
        "C",
        "caso"
      ],
      [
        "R",
        "venta"
      ]
    ]
  },
  "PLANES": {
    "cafe": [
      [
        "Ángulo",
        "Hacer buen café en casa no exige una máquina cara ni hablar como jurado de cata. Con la molienda justa, agua a buena temperatura y granos recién tostados, tu cafetera de siempre cambia de sabor desde la primera mañana."
      ],
      [
        "Promesa",
        "Que prepares en casa un café rico, limpio y sin amargor quemado usando la cafetera que ya tienes en la cocina."
      ],
      [
        "Cliente",
        "Gente de 25 a 40 años que trabaja cerca de la cafetería, toma café todos los días y quiere dejar de resignarse al café quemado de oficina."
      ],
      [
        "Pilares",
        "Recetas prácticas para cafetera italiana, prensa francesa y filtro; mitos del café de supermercado; vida de tostador de barrio y lotes frescos."
      ],
      [
        "Formatos",
        "Reels cortos desde la barra mostrando el ajuste en vivo y carruseles de cocina listos para guardar junto a la cafetera."
      ],
      [
        "Voz",
        "Cercana, práctica y sin snobismo. Si algo suena a diccionario técnico, se traduce a cucharas, minutos y fuego bajo."
      ],
      [
        "Diferencia",
        "Tostamos en lotes chicos cada semana y te molemos el grano según la cafetera exacta que usas en casa."
      ],
      [
        "Palabra clave",
        "CAFE para enviar la guía de molienda y proporciones según cada cafetera doméstica."
      ],
      [
        "Qué vende",
        "Bolsas de 250 g y 500 g recién tostadas, suscripción quincenal de barrio y talleres cortos de sábado."
      ]
    ],
    "arco": [
      [
        "Ángulo",
        "Un departamento chico no se arregla tirando paredes ni comprando muebles miniatura. Se resuelve midiendo bien los pasos, eligiendo piezas proporcionadas y ordenando la luz para que cada metro rinda."
      ],
      [
        "Promesa",
        "Ayudarte a distribuir tu departamento de menos de 60 m² antes de gastar en muebles que chocan o quitan luz."
      ],
      [
        "Cliente",
        "Parejas que estrenan un departamento chico, están entre cajas y quieren armar su casa con calma sin equivocarse en compras caras."
      ],
      [
        "Pilares",
        "Medidas mínimas de paso, lectura de planos reales, iluminación por capas, guardado vertical y errores comunes al amoblar."
      ],
      [
        "Formatos",
        "Reels con cinta métrica en mano sobre espacios reales y carruseles de plano antes/después para guardar antes de ir a una mueblería."
      ],
      [
        "Voz",
        "Clara, serena y con criterio de taller. Explicamos el porqué de cada centímetro sin palabras rebuscadas."
      ],
      [
        "Diferencia",
        "Diseñamos sobre tu presupuesto real y tus muebles actuales; no te vendemos una revista imposible de vivir."
      ],
      [
        "Palabra clave",
        "PLANO para recibir la hoja de medidas básicas y revisión rápida de distribución."
      ],
      [
        "Qué vende",
        "Asesoría de distribución y diseño de interiores por llamada previa para departamentos de hasta 60 m²."
      ]
    ],
    "nido": [
      [
        "Ángulo",
        "En una casa donde trabajan los dos, el problema rara vez es falta de ganas: es que las tareas viven en la cabeza de una sola persona. Cuando todo queda visible y con dueño, bajan los recordatorios y los roces."
      ],
      [
        "Promesa",
        "Que repartan las tareas de la casa de forma justa y visible, sin perseguir a nadie ni cargar con la lista mental."
      ],
      [
        "Cliente",
        "Familias y parejas con dos trabajos que llegan cansadas a la noche y discuten siempre por los mismos platos, compras o turnos."
      ],
      [
        "Pilares",
        "Carga mental explicada sin culpas, rutinas de 15 minutos, reparto por responsabilidad completa y trucos simples dentro de la app."
      ],
      [
        "Formatos",
        "Reels de situaciones cotidianas en casa con salida práctica y carruseles paso a paso para sentarse a repartir el domingo."
      ],
      [
        "Voz",
        "Directa, empática y con humor ligero. Cero sermones de pareja perfecta y soluciones que aguantan una semana pesada."
      ],
      [
        "Diferencia",
        "Nido no es otra lista de pendientes: asigna dueños de principio a fin, rota tareas pesadas y avisa sola para que nadie haga de policía."
      ],
      [
        "Palabra clave",
        "NIDO para enviar la plantilla de reparto semanal y acceso de prueba a la app."
      ],
      [
        "Qué vende",
        "Suscripción mensual o anual a la app Nido para organizar tareas, compras y turnos de la casa."
      ]
    ]
  },
  "RECURSOS": [
    {
      "palabra": "CAFE",
      "marca": "cafe",
      "titulo": "Guía de molienda y agua en casa",
      "que": "Hoja de una página con el grosor de molienda, la dosis aproximada en cucharas o gramos y los pasos base para cafetera italiana, prensa francesa y filtro de papel.",
      "link": "https://example.com/cafe-lluvia-guia",
      "piezas": "Reels de recetas y carruseles de mitos",
      "estado": "Listo para enviar",
      "listo": true,
      "dm": "¡Hola! Aquí tienes la guía de molienda y proporciones de Café Lluvia: https://example.com/cafe-lluvia-guia. Si me dices qué cafetera usas en casa, te paso el ajuste exacto."
    },
    {
      "palabra": "PLANO",
      "marca": "arco",
      "titulo": "Lista de medidas para 60 m²",
      "que": "Guía práctica con medidas mínimas de paso, alturas de lámparas, distancias de mesa y sillón, y pasos para dibujar tu departamento antes de comprar un mueble.",
      "link": "https://example.com/estudio-arco-plano",
      "piezas": "Reels de medidas y clase en vivo",
      "estado": "Listo para enviar",
      "listo": true,
      "dm": "¡Hola! Aquí tienes la lista de medidas de Estudio Arco: https://example.com/estudio-arco-plano. Si ya tienen plano o están por mudarse, cuéntame cuántos metros tiene y te doy un tip."
    },
    {
      "palabra": "NIDO",
      "marca": "nido",
      "titulo": "Plantilla de reparto semanal",
      "que": "Mapa de tareas visibles e invisibles de la casa para sentarse 15 minutos el domingo, repartir dueños completos y pasar la lista directo a Nido.",
      "link": "https://example.com/nido-reparto",
      "piezas": "Carruseles de domingo y reels de carga mental",
      "estado": "Borrador revisándose antes de lanzar",
      "listo": false,
      "dm": "¡Hola! Te dejo la plantilla de reparto semanal de Nido: https://example.com/nido-reparto. Pruébala este domingo y dime qué tarea les costaba más ordenar."
    }
  ],
  "PAL": {
    "cafe": {
      "bg": "#1B1411",
      "fg": "#FBF5EE",
      "mut": "#BDB0A4",
      "ac": "#F5A623"
    },
    "arco": {
      "bg": "#111C24",
      "fg": "#F4F7FA",
      "mut": "#A3B4C2",
      "ac": "#FF8A5B"
    },
    "nido": {
      "bg": "#1D1529",
      "fg": "#F7F4FC",
      "mut": "#B5A8C9",
      "ac": "#6BE0A0"
    }
  },
  "QUIEN": {
    "cafe": "Ana lleva Café Lluvia, una cafetería de barrio donde tuesta su propio café en lotes chicos. Habla desde la barra con gente de 25 a 40 años que trabaja cerca y quiere aprender a preparar un buen café en casa sin volverse experta ni gastar de más.",
    "arco": "Bruno dirige Estudio Arco, un estudio de interiorismo enfocado en departamentos chicos. Ayuda a parejas que estrenan menos de 60 m² a leer el plano, cuidar los metros de paso y comprar muebles que duren sin ahogar el espacio.",
    "nido": "Carla creó Nido, una app simple para repartir las tareas de la casa en familias con dos trabajos. Habla claro sobre la carga mental, el orden posible entre semana y cómo dejar de discutir por quién hace qué."
  },
  "BRIEF": {
    "cafe": "Enseñar a preparar café rico en casa con recetas simples para cafetera italiana, prensa y filtro. Meta: atraer vecinos y lectores cercanos para que prueben los granos recién tostados y pidan la guía con la palabra CAFE.",
    "arco": "Mostrar cómo resolver la distribución, luz y guardado de departamentos de menos de 60 m². Meta: generar confianza con medidas prácticas, llevar parejas a la clase en vivo y agendar llamadas honestas con la palabra PLANO.",
    "nido": "Visibilizar las tareas invisibles del hogar y proponer acuerdos simples para familias con dos trabajos. Meta: que prueben la plantilla de reparto semanal con la palabra NIDO y adopten la app en casa."
  },
  "PALABRAS_MARCA": {
    "cafe": [
      "CAFE",
      "MOLINO"
    ],
    "arco": [
      "PLANO",
      "LUZ"
    ],
    "nido": [
      "NIDO",
      "REPARTO"
    ]
  },
  "TOQUE": {
    "cafe": "Olor a tostado fresco, recetas sin vueltas y humor suave de barra de barrio.",
    "arco": "Cinta métrica en mano, planos limpios y calma para decidir antes de comprar.",
    "nido": "Escenas reales de cocina, alivio sin culpas y soluciones que caben en 15 minutos."
  },
  "CASOS_CONFIG": {
    "cafe": {
      "dificultad": "Bajo · se graba en la barra",
      "formato": "Mini historia de antes y después en la taza: qué cafetera usaba el vecino, qué ajuste probó y qué cambió al primer sorbo.",
      "checklist": [
        "Pedir permiso escrito antes de mostrar nombre o rostro.",
        "Decir qué cafetera usa y cuál era el sabor que le molestaba.",
        "Mostrar el ajuste concreto de molienda, agua o dosis.",
        "Contar qué notó en la primera taza sin exagerar.",
        "Cerrar invitando a probar el mismo ajuste en casa."
      ],
      "sugerencias": [
        "Vecino que pasó de quemar la italiana a disfrutarla sin azúcar.",
        "Oficina cercana que cambió el café instantáneo por prensa francesa.",
        "Cliente que aprendió a moler distinto para filtro y prensa."
      ]
    },
    "arco": {
      "dificultad": "Medio · requiere plano y permiso",
      "formato": "Comparación clara de plano original frente a plano resuelto, explicando tres decisiones de medidas, luz y guardado.",
      "checklist": [
        "Pedir autorización explícita de la pareja antes de publicar fotos o plano.",
        "Mostrar metros cuadrados reales y problema principal al mudarse.",
        "Explicar tres cambios concretos con medidas visibles.",
        "Incluir qué muebles conservaron para cuidar el presupuesto.",
        "Cerrar con una pregunta útil para quien vive en metros parecidos."
      ],
      "sugerencias": [
        "Monoambiente de 38 m² que separó escritorio y cama sin levantar muros.",
        "Living comedor de 48 m² donde cabía mesa para seis sin bloquear el balcón.",
        "Cocina angosta que duplicó guardado aprovechando la pared hasta el techo."
      ]
    },
    "nido": {
      "dificultad": "Medio · cuida privacidad familiar",
      "formato": "Relato corto de una familia real (con nombre cambiado si prefiere) sobre el roce que repetían y cómo lo ordenaron.",
      "checklist": [
        "Confirmar si prefieren usar solo iniciales o primer nombre.",
        "Describir la rutina real de dos trabajos sin idealizarla.",
        "Mostrar qué tres tareas invisibles salieron a la luz.",
        "Contar el acuerdo concreto que les funcionó al menos dos semanas.",
        "Evitar promesas absolutas: hablar de calma real, no de casa perfecta."
      ],
      "sugerencias": [
        "Pareja que dejó de discutir los domingos por compras y viandas.",
        "Familia con turnos rotativos que organizó la ropa en dos días fijos.",
        "Casa donde las tareas de mantenimiento pasaron a recordatorio mensual."
      ]
    }
  },
  "IMAGEN_MARCA": {
    "cafe": {
      "estilo": "Cálido, artesanal y cercano",
      "ropa": "Delantal de lino oscuro y camiseta lisa",
      "fondo": "Barra de madera, molino y bolsas kraft de café",
      "luz": "Natural lateral de ventana",
      "tono": "Amigo de barrio que sabe mucho pero explica simple"
    },
    "arco": {
      "estilo": "Limpio, arquitectónico y sereno",
      "ropa": "Camisa neutra o suéter liso en tonos piedra",
      "fondo": "Mesa de planos, muestras de madera y pared clara",
      "luz": "Difusa de día, sin sombras duras",
      "tono": "Criterio tranquilo, preciso y sin apuro para comprar"
    },
    "nido": {
      "estilo": "Cotidiano, ordenado y amable",
      "ropa": "Ropa cómoda de casa en tonos suaves",
      "fondo": "Cocina despejada, mesa familiar y celular en mano",
      "luz": "Clara de mañana o tarde cálida",
      "tono": "Directo, empático y con guiño cómplice del día a día"
    }
  },
  "SESION_FOTOS": [
    {
      "k": "barra",
      "t": "Barra de café",
      "cuando": "Martes antes de abrir, luz de mañana",
      "min": 20,
      "marcas": [
        "cafe"
      ],
      "fotos": [
        [
          "b-molino",
          "Molienda en mano",
          "Primer plano del café molido cayendo sobre papel limpio para mostrar el grosor."
        ],
        [
          "b-italiana",
          "Cafetera italiana",
          "Plano medio llenando la base con agua caliente antes de ponerla al fuego."
        ],
        [
          "b-bolsas",
          "Tueste del día",
          "Ana sellando bolsas kraft en la barra con las etiquetas al frente."
        ],
        [
          "b-taza",
          "Vertido en taza",
          "Plano detalle del café cayendo lento con vapor suave contra fondo oscuro."
        ]
      ]
    },
    {
      "k": "depto",
      "t": "Mesa de planos y depto",
      "cuando": "Jueves al mediodía con ventana abierta",
      "min": 25,
      "marcas": [
        "arco"
      ],
      "fotos": [
        [
          "d-plano",
          "Plano y lápiz",
          "Plano cenital de Bruno marcando un paso de 90 cm sobre un croquis limpio."
        ],
        [
          "d-cinta",
          "Cinta métrica",
          "Plano medio midiendo la distancia entre sillón y mesa ratona en un living chico."
        ],
        [
          "d-muestras",
          "Paleta de materiales",
          "Maderas claras, tela neutra y pintura mate ordenadas junto a la ventana."
        ],
        [
          "d-cortina",
          "Luz y cortina",
          "Toma vertical mostrando cómo una cortina de techo a piso alarga la pared."
        ]
      ]
    },
    {
      "k": "casa",
      "t": "Cocina y mesa familiar",
      "cuando": "Domingo a la tarde con mesa despejada",
      "min": 15,
      "marcas": [
        "nido"
      ],
      "fotos": [
        [
          "c-reunion",
          "Reunión de 15 min",
          "Carla con cuaderno y celular en la mesa de la cocina revisando la semana."
        ],
        [
          "c-app",
          "Pantalla de tareas",
          "Plano detalle de mano marcando una tarea completada en el celular."
        ],
        [
          "c-pizarra",
          "Calendario visible",
          "Vista limpia de notas semanales ordenadas junto a la puerta de la heladera."
        ],
        [
          "c-cocina",
          "Cocina al cierre",
          "Plano abierto de la mesada ordenada al final del día con luz cálida."
        ]
      ]
    }
  ],
  "METODO_MARCA": {
    "cafe": {
      "avatar": "Persona de 25 a 40 años que trabaja cerca, compra café rico afuera y quiere replicarlo en casa sin gastar una fortuna.",
      "desc": "Demostraciones cortas que corrigen un error común en la taza.",
      "cons": "Guías guardables por cafetera, comparativas de molienda y respuestas a dudas reales que llegan a la barra.",
      "formas": "Reels de 35 a 45 segundos con objeto en mano y carruseles de 6 láminas con pasos numerados y sin palabras técnicas.",
      "visual": "Planos limpios sobre madera cálida, vapor real, texto corto arriba y contraste alto para leer en el colectivo."
    },
    "arco": {
      "avatar": "Pareja que estrena departamento de menos de 60 m² y teme comprar muebles grandes, incómodos o mal iluminados.",
      "desc": "Reglas simples de medidas y luz que cualquiera puede probar hoy con cinta métrica.",
      "cons": "Análisis de planos reales, errores antes de mudarse y checklist descargable para ir a ver muebles con criterio.",
      "formas": "Reels midiendo espacios en vivo, carruseles con croquis limpios y una clase gratis mensual sobre distribución.",
      "visual": "Líneas rectas, fondos claros o azul pizarra, flechas de medidas grandes y cero saturación de texto en pantalla."
    },
    "nido": {
      "avatar": "Familia o pareja con dos trabajos que siente que las tareas de la casa siempre recaen en la misma persona.",
      "desc": "Escenas cortas que ponen nombre a la carga mental sin señalar culpables.",
      "cons": "Métodos de reparto en 15 minutos, acuerdos por tarea completa y ejemplos concretos de cómo ordenarlo en Nido.",
      "formas": "Reels hablados a cámara desde la cocina y carruseles de domingo listos para compartirle a tu pareja.",
      "visual": "Espacios reales y cotidianos, tipografía limpia sobre fondos oscuros con acento menta y ritmo pausado."
    }
  },
  "REGLAS_MARCA": {
    "cafe": [
      "Nunca hables como jurado de cata ni humilles a quien toma café con leche o azúcar: el mejor café es el que disfrutas en tu cocina.",
      "Cada receta debe poder hacerse con herramientas comunes de casa (cuchara, tetera y reloj) además de la opción con balanza.",
      "Cero datos ni estudios inventados: muestra el cambio real en molienda, temperatura del agua y tiempo de extracción."
    ],
    "arco": [
      "Nunca recomiendes tirar paredes o hacer obras caras cuando una buena distribución de muebles y luz resuelve el problema.",
      "Da siempre medidas concretas en centímetros para que la pareja pueda probarlo con cinta de papel en el piso antes de comprar.",
      "Cero promesas de plusvalía ni urgencia falsa: ayudamos a decidir con calma sobre los metros y el presupuesto reales."
    ],
    "nido": [
      "Nunca pongas a una persona de la pareja como la mala o la desordenada: el problema es el sistema invisible, no el carácter.",
      "Cada consejo tiene que sobrevivir a un martes cansado con dos trabajos, no a una casa de revista sin horarios.",
      "Cero estadísticas inventadas ni testimonios fabricados: cuenta situaciones reconocibles y acuerdos probables hoy mismo."
    ]
  },
  "REGLAS": [
    "Habla de tú. Frases cortas, directo y con el porqué, nunca con tono de vendedor. Si usa un término técnico, lo explica en la misma frase.",
    "Nada de promesas de resultados ni de casos inventados: un antes y después se muestra solo con permiso.",
    "Cada cifra tiene su fuente. Si no la tiene, se dice la idea sin el número.",
    "Nunca se publican datos personales de clientes ni de la familia.",
    "Nada de urgencia falsa, cupos inventados ni precios antes del peldaño 9."
  ],
  "PROHIBIDO": [
    {
      "re": "(^|[^a-záéíóúñ])(comentá|hacé|mirá|probá|tenés|querés|podés|sabés|guardá|seguime)(?![a-záéíóúñ])",
      "msg": "Usa «tú», no «vos» (comenta, haz, mira). Cámbialo en config.js si tu marca habla de vos."
    }
  ],
  "PROHIBIDO_MARCA": {
    "nido": [
      {
        "re": "resultados? garantizad",
        "msg": "Nido no garantiza resultados."
      }
    ]
  },
  "CIERRE": [
    "arco"
  ],
  "MONEDA": "$",
  "CUPO_YT": {},
  "CUPO_CUENTA": {},
  "SIN_VENTA": [],
  "VENTA": {},
  "DIA_AGENTE": {}
};

/* Color de cada marca en la app: sale de PAL y se oscurece solo en el tema claro. No hace falta tocarlo. */
{
  const vars = f => Object.entries(CONFIG.PAL).map(([k, p]) => `--m-${k}:${f(p.ac)}`).join(";");
  const oscuro = vars(c => c), claro = vars(c => `color-mix(in oklab, ${c} 52%, #000)`), e = document.createElement("style");
  e.textContent = `:root,:root[data-theme="dark"]{${oscuro}}@media (prefers-color-scheme:light){:root:not([data-theme="dark"]){${claro}}}:root[data-theme="light"]{${claro}}`;
  document.head.append(e);
}
