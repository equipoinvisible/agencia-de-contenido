/* YOUR BRANDS. This is the only file you need to edit to use the app with your own brands.
   Café Lluvia, Estudio Arco, and Nido are made up: delete them and add yours with the same structure.
   The short key (cafe, arco, nido) is also used by carruseles/marcas.js, the idea bank, and the content pieces.
   Then run `node server.mjs --nuevo` to start with a clean database. */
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
        "Angle",
        "Making great coffee at home doesn't take an expensive machine or cupping-judge jargon. With the right grind, water at the right temperature, and freshly roasted beans, your everyday brewer tastes better from morning one."
      ],
      [
        "Promise",
        "Brew a rich, clean cup at home without burnt bitterness, using the coffee maker already sitting in your kitchen."
      ],
      [
        "Audience",
        "People aged 25 to 40 who work near the shop, drink coffee every day, and are done settling for burnt office coffee."
      ],
      [
        "Pillars",
        "Practical recipes for moka pot, French press, and pour-over; supermarket coffee myths; neighborhood roaster life and fresh weekly batches."
      ],
      [
        "Formats",
        "Short reels from the bar showing the tweak live, plus kitchen-ready carousels worth saving right next to your coffee maker."
      ],
      [
        "Voice",
        "Warm, practical, zero snobbery. If anything sounds like a coffee textbook, translate it into spoons, minutes, and low heat."
      ],
      [
        "Edge",
        "We roast in small batches every week and grind your beans to match the exact brewer you use at home."
      ],
      [
        "Keyword",
        "CAFE to send the grind and ratio guide for every home brewer."
      ],
      [
        "What it sells",
        "Freshly roasted 250 g and 500 g bags, a biweekly neighborhood subscription, and short Saturday workshops."
      ]
    ],
    "arco": [
      [
        "Angle",
        "You don't fix a small apartment by knocking down walls or buying tiny furniture. You fix it by measuring walkways, picking well-proportioned pieces, and layering light so every square meter works."
      ],
      [
        "Promise",
        "Help you lay out your under-60 m² apartment before you spend money on furniture that bumps into doors or blocks the light."
      ],
      [
        "Audience",
        "Couples moving into their first small apartment, surrounded by boxes, who want to furnish calmly without expensive mistakes."
      ],
      [
        "Pillars",
        "Minimum walkway clearances, reading real floor plans, layered lighting, vertical storage, and common furnishing mistakes."
      ],
      [
        "Formats",
        "Tape-measure reels in real spaces and before/after floor plan carousels to save before heading to a furniture store."
      ],
      [
        "Voice",
        "Clear, calm, studio-grounded. We explain the why behind every centimeter with zero pretentious jargon."
      ],
      [
        "Edge",
        "We design around your real budget and the furniture you already own—not an unlivable magazine spread."
      ],
      [
        "Keyword",
        "PLAN to get the basic clearance cheat sheet and a quick layout check."
      ],
      [
        "What it sells",
        "Layout and interior design consulting (booked via a quick intro call) for apartments up to 60 m²."
      ]
    ],
    "nido": [
      [
        "Angle",
        "In a two-income home, the problem is rarely a lack of willingness: it's that the chore list lives inside one person's head. Once everything is visible with a clear owner, the reminders and friction drop."
      ],
      [
        "Promise",
        "Split household chores fairly and visibly, without nagging anyone or carrying the whole mental load."
      ],
      [
        "Audience",
        "Dual-income couples and families who get home tired at night and keep arguing over the same dishes, groceries, or errands."
      ],
      [
        "Pillars",
        "Mental load explained without blame, 15-minute routines, end-to-end task ownership, and simple tricks inside the app."
      ],
      [
        "Formats",
        "Everyday home-scene reels with a practical takeaway and step-by-step carousels for a quick Sunday reset."
      ],
      [
        "Voice",
        "Direct, empathetic, lightly humorous. Zero perfect-couple lectures—just systems that survive a hectic week."
      ],
      [
        "Edge",
        "Nido isn't another to-do list: it assigns full ownership from start to finish, rotates heavy chores, and sends the reminders so nobody has to play household police."
      ],
      [
        "Keyword",
        "NIDO to send the weekly chore-split template and free app trial."
      ],
      [
        "What it sells",
        "Monthly or annual subscription to the Nido app for organizing chores, groceries, and household turns."
      ]
    ]
  },
  "RECURSOS": [
    {
      "palabra": "CAFE",
      "marca": "cafe",
      "titulo": "Home grind and water guide",
      "que": "A one-page cheat sheet with grind sizes, rough spoon or gram doses, and base steps for moka pot, French press, and paper filter.",
      "link": "https://example.com/cafe-lluvia-guia",
      "piezas": "Recipe reels and myth carousels",
      "estado": "Ready to send",
      "listo": true,
      "dm": "Hey! Here's the Café Lluvia grind and ratio guide: https://example.com/cafe-lluvia-guia. Tell me which coffee maker you use at home and I'll send you the exact tweak."
    },
    {
      "palabra": "PLAN",
      "marca": "arco",
      "titulo": "Under-60 m² sizing checklist",
      "que": "A practical guide with minimum walkway clearances, lamp heights, sofa-to-table spacing, and steps to sketch your apartment before buying furniture.",
      "link": "https://example.com/estudio-arco-plano",
      "piezas": "Measurement reels and live class",
      "estado": "Ready to send",
      "listo": true,
      "dm": "Hey! Here's the Estudio Arco sizing checklist: https://example.com/estudio-arco-plano. If you already have a floor plan or are about to move in, tell me how many square meters it is and I'll share a quick tip."
    },
    {
      "palabra": "NIDO",
      "marca": "nido",
      "titulo": "Weekly chore-split template",
      "que": "A map of visible and invisible household tasks so you can sit down for 15 minutes on Sunday, assign full owners, and drop the list straight into Nido.",
      "link": "https://example.com/nido-reparto",
      "piezas": "Sunday carousels and mental load reels",
      "estado": "Draft under review before launch",
      "listo": false,
      "dm": "Hey! Here's Nido's weekly chore-split template: https://example.com/nido-reparto. Try it this Sunday and tell me which chore has been the hardest to sort out."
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
    "cafe": "Ana runs Café Lluvia, a neighborhood coffee shop where she roasts her own beans in small batches. She speaks from behind the bar to 25–40-year-olds working nearby who want to brew great coffee at home without becoming experts or overspending.",
    "arco": "Bruno leads Estudio Arco, an interior design studio focused on small apartments. He helps couples moving into under-60 m² spaces read their floor plan, protect walkway clearance, and buy furniture that lasts without crowding the room.",
    "nido": "Carla created Nido, a simple app for splitting household chores in dual-income families. She speaks plainly about the mental load, realistic weekday order, and how to stop fighting over who does what."
  },
  "BRIEF": {
    "cafe": "Teach how to brew tasty coffee at home with simple recipes for moka pot, French press, and pour-over. Goal: attract nearby neighbors and commuters so they try freshly roasted beans and request the guide with the keyword CAFE.",
    "arco": "Show how to solve layout, lighting, and storage in apartments under 60 m². Goal: build trust with practical measurements, bring couples to the live class, and book honest intro calls with the keyword PLAN.",
    "nido": "Make invisible household tasks visible and offer simple agreements for dual-income families. Goal: get them to try the weekly chore-split template with the keyword NIDO and adopt the app at home."
  },
  "PALABRAS_MARCA": {
    "cafe": [
      "CAFE",
      "GRIND"
    ],
    "arco": [
      "PLAN",
      "LIGHT"
    ],
    "nido": [
      "NIDO",
      "SPLIT"
    ]
  },
  "TOQUE": {
    "cafe": "Fresh-roast aroma, no-fuss recipes, and warm neighborhood-bar humor.",
    "arco": "Tape measure in hand, clean floor plans, and calm decision-making before you buy.",
    "nido": "Real kitchen moments, blame-free relief, and solutions that fit into 15 minutes."
  },
  "CASOS_CONFIG": {
    "cafe": {
      "dificultad": "Low · filmed at the bar",
      "formato": "Before-and-after mini story in the cup: what brewer the neighbor used, what tweak they tried, and what changed on the first sip.",
      "checklist": [
        "Get written permission before showing a name or face.",
        "Say which brewer they use and what flavor issue bugged them.",
        "Show the exact grind, water, or dose tweak.",
        "Share what they noticed on the first cup without exaggerating.",
        "Close by inviting viewers to try the same tweak at home."
      ],
      "sugerencias": [
        "Neighbor who went from burning their moka pot to drinking it without sugar.",
        "Nearby office that swapped instant coffee for a French press.",
        "Regular who learned to use different grinds for pour-over and French press."
      ]
    },
    "arco": {
      "dificultad": "Medium · needs floor plan and permission",
      "formato": "Clear side-by-side of the original floor plan vs. the solved layout, explaining three decisions on clearance, light, and storage.",
      "checklist": [
        "Get explicit consent from the couple before posting photos or floor plans.",
        "Show actual square meters and the main move-in bottleneck.",
        "Explain three concrete changes with visible measurements.",
        "Include which existing furniture they kept to protect the budget.",
        "Close with a helpful question for people living in similar square footage."
      ],
      "sugerencias": [
        "38 m² studio that separated desk and bed without building walls.",
        "48 m² living-dining room that fit a six-person table without blocking the balcony.",
        "Narrow galley kitchen that doubled storage by going all the way to the ceiling."
      ]
    },
    "nido": {
      "dificultad": "Medium · protect family privacy",
      "formato": "Short story of a real family (names changed if preferred) about the recurring friction they had and how they sorted it out.",
      "checklist": [
        "Confirm whether they prefer initials only or first name.",
        "Describe their real dual-income routine without romanticizing it.",
        "Show which three invisible chores came to light.",
        "Share the concrete agreement that held up for at least two weeks.",
        "Skip absolute promises: talk about real calm, not a spotless house."
      ],
      "sugerencias": [
        "Couple who stopped arguing on Sundays over groceries and cooking.",
        "Family with rotating shifts who locked laundry into two set days.",
        "Home where maintenance chores moved to a monthly reminder."
      ]
    }
  },
  "IMAGEN_MARCA": {
    "cafe": {
      "estilo": "Warm, craft-focused, approachable",
      "ropa": "Dark linen apron and plain tee",
      "fondo": "Wood coffee bar, grinder, and kraft coffee bags",
      "luz": "Soft side daylight from the window",
      "tono": "Neighborhood friend who knows a lot and explains it simply"
    },
    "arco": {
      "estilo": "Clean, architectural, calm",
      "ropa": "Neutral shirt or solid sweater in stone tones",
      "fondo": "Drafting table, wood samples, and light wall",
      "luz": "Diffused daylight, no harsh shadows",
      "tono": "Calm, precise eye with zero rush to buy"
    },
    "nido": {
      "estilo": "Everyday, tidy, friendly",
      "ropa": "Comfortable home clothes in soft tones",
      "fondo": "Clear kitchen counter, dining table, phone in hand",
      "luz": "Bright morning light or warm late afternoon",
      "tono": "Direct, empathetic, with a knowing everyday wink"
    }
  },
  "SESION_FOTOS": [
    {
      "k": "barra",
      "t": "Coffee bar",
      "cuando": "Tuesday before opening, morning light",
      "min": 20,
      "marcas": [
        "cafe"
      ],
      "fotos": [
        [
          "b-molino",
          "Grind in hand",
          "Close-up of ground coffee falling onto clean paper to show grind size."
        ],
        [
          "b-italiana",
          "Moka pot",
          "Medium shot filling the base with hot water before putting it on the stove."
        ],
        [
          "b-bolsas",
          "Today's roast",
          "Ana sealing kraft bags at the bar with the labels facing camera."
        ],
        [
          "b-taza",
          "Pouring into a mug",
          "Detail shot of coffee pouring slowly with gentle steam against a dark backdrop."
        ]
      ]
    },
    {
      "k": "depto",
      "t": "Drafting table & apartment",
      "cuando": "Thursday midday with the window open",
      "min": 25,
      "marcas": [
        "arco"
      ],
      "fotos": [
        [
          "d-plano",
          "Floor plan & pencil",
          "Overhead shot of Bruno marking a 90 cm walkway on a clean sketch."
        ],
        [
          "d-cinta",
          "Tape measure",
          "Medium shot measuring the gap between sofa and coffee table in a small living room."
        ],
        [
          "d-muestras",
          "Material palette",
          "Light woods, neutral fabric, and matte paint swatches laid out by the window."
        ],
        [
          "d-cortina",
          "Light & curtains",
          "Vertical shot showing how floor-to-ceiling curtains visually heighten the wall."
        ]
      ]
    },
    {
      "k": "casa",
      "t": "Kitchen & family table",
      "cuando": "Sunday afternoon with a cleared table",
      "min": 15,
      "marcas": [
        "nido"
      ],
      "fotos": [
        [
          "c-reunion",
          "15-minute reset",
          "Carla with a notebook and phone at the kitchen table reviewing the week."
        ],
        [
          "c-app",
          "Task screen",
          "Detail shot of a hand checking off a completed chore on the phone."
        ],
        [
          "c-pizarra",
          "Visible schedule",
          "Clean view of neat weekly notes next to the fridge door."
        ],
        [
          "c-cocina",
          "Evening kitchen reset",
          "Wide shot of a clear countertop at the end of the day in warm light."
        ]
      ]
    }
  ],
  "METODO_MARCA": {
    "cafe": {
      "avatar": "25–40-year-old working nearby who buys good coffee out and wants to match it at home without spending a fortune.",
      "desc": "Short demos that fix one common cup mistake.",
      "cons": "Saveable brewer guides, grind comparisons, and answers to real questions heard at the bar.",
      "formas": "35–45-second prop-in-hand reels and 6-slide numbered carousels with zero coffee jargon.",
      "visual": "Clean shots on warm wood, real steam, short top text, and high contrast for reading on the commute."
    },
    "arco": {
      "avatar": "Couple moving into an apartment under 60 m² who worry about buying oversized, awkward, or poorly lit furniture.",
      "desc": "Simple clearance and lighting rules anyone can test today with a tape measure.",
      "cons": "Real floor plan breakdowns, pre-move-in mistakes, and a downloadable checklist for shopping with confidence.",
      "formas": "Live tape-measure reels, clean sketch carousels, and a free monthly live class on layouts.",
      "visual": "Crisp lines, light or slate-blue backgrounds, bold measurement arrows, and zero on-screen clutter."
    },
    "nido": {
      "avatar": "Dual-income couple or family who feel household tasks always land on the same person.",
      "desc": "Short everyday scenes that name the mental load without pointing fingers.",
      "cons": "15-minute chore-split methods, end-to-end ownership agreements, and concrete examples of setting it up in Nido.",
      "formas": "Talking-head reels from the kitchen and Sunday carousels ready to forward to your partner.",
      "visual": "Real lived-in spaces, clean type on dark backgrounds with mint accents, and an unhurried pace."
    }
  },
  "REGLAS_MARCA": {
    "cafe": [
      "Never talk like a cupping judge or shame anyone who takes coffee with milk or sugar: the best coffee is the one you enjoy in your kitchen.",
      "Every recipe must work with everyday kitchen tools (spoon, kettle, clock) alongside the scale option.",
      "Zero made-up stats or studies: show the real change in grind size, water temperature, and brew time."
    ],
    "arco": [
      "Never recommend knocking down walls or costly renovations when smart furniture layout and lighting solve it.",
      "Always give concrete centimeter measurements so the couple can test it on the floor with painter's tape before buying.",
      "Zero property-value promises or fake urgency: we help people decide calmly within their real space and budget."
    ],
    "nido": [
      "Never cast one partner as the villain or the messy one: the problem is the invisible system, not character.",
      "Every tip has to survive a tired Tuesday with two jobs, not a magazine-perfect house with no schedule.",
      "Zero made-up statistics or fabricated testimonials: share recognizable situations and agreements they can try today."
    ]
  },
  "REGLAS": [
    "Speak directly to the reader. Short sentences, clear why, never pushy. If you use a technical term, explain it in the same sentence.",
    "No guaranteed results or made-up case studies: only share a before-and-after with written permission.",
    "Every number needs a source. Without one, make the point without the number.",
    "Never publish personal details of clients or family.",
    "No fake urgency, made-up spots, or pricing before step 9."
  ],
  "PROHIBIDO": [
    {
      "re": "(^|[^a-z])(game-?changer|synergy|unlock your potential|guru)(?![a-z])",
      "msg": "Skip hype words and corporate jargon. Edit this rule in config.js to fit your brand's voice."
    }
  ],
  "PROHIBIDO_MARCA": {
    "nido": [
      {
        "re": "guaranteed? results?",
        "msg": "Nido does not guarantee results."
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

/* Brand accent color in the app: pulled from PAL and auto-darkened in light theme. No need to touch this. */
{
  const vars = f => Object.entries(CONFIG.PAL).map(([k, p]) => `--m-${k}:${f(p.ac)}`).join(";");
  const oscuro = vars(c => c), claro = vars(c => `color-mix(in oklab, ${c} 52%, #000)`), e = document.createElement("style");
  e.textContent = `:root,:root[data-theme="dark"]{${oscuro}}@media (prefers-color-scheme:light){:root:not([data-theme="dark"]){${claro}}}:root[data-theme="light"]{${claro}}`;
  document.head.append(e);
}
