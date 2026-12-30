# Agencia de contenido

**La agencia de tus marcas, en tu computadora: qué toca publicar, qué grabar, cómo cerrar la venta y un equipo de agentes que escribe. Tú apruebas.**

*A content agency you run on your own machine: weekly plan, shooting list, carousels, sales-call guide, live-class slides and AI agents that draft while you approve. No server, no account, no dependencies. The interface is in Spanish.*

![Agencia de contenido](docs/agencia.gif)

| Sección | Qué resuelve |
|---|---|
| **Semana** | Un perfil por marca, con sus piezas del día, historias, 4 destacadas, anuncios, oferta, campaña y casos de éxito |
| **Grabar** | Los guiones de la semana en orden, con un modo para leer en grande, y la sesión de fotos |
| **Calendario** | Todas tus marcas juntas, por mes o por semana |
| **Cierre** | La guía de la llamada: preguntas, objeciones, señales, ficha de cada persona y nota de la llamada |
| **Clases** | Las láminas de tu clase en vivo, con reloj y notas que solo ves tú |
| **Configuración** | El método entero, el banco de ideas, los formatos que rindieron 3 veces más y tus referentes |

## Probarla en un minuto

Necesitas Node 22 o más. No se instala nada.

```bash
git clone https://github.com/equipoinvisible/agencia-de-contenido && cd agencia-de-contenido
node server.mjs            # abre http://127.0.0.1:4173 con 3 marcas inventadas
```

Cuando quieras usarla con las tuyas:

1. Cambia `web/config.js`: tus marcas, sus colores, a quién ayudan y qué no dicen nunca.
2. `node server.mjs --nuevo` guarda una copia de lo que hay y empieza con la base vacía.

Lo que escribes queda en `datos/mio.json`, en tu computadora. `datos/mio*.json` está en `.gitignore` (esto no afecta a archivos ya rastreados); los archivos de ejemplo en `datos/` sí se incluyen en el repositorio. Comprueba qué archivos vas a subir.

## Con qué IA

Con la que ya tengas en la terminal. Si está Claude Code, la app lo encuentra sola y puede escribir ideas, rehacer una pieza o revisar una llamada. Otra IA:

```bash
AGENCIA_IA="mi-comando --su-modo" node server.mjs
```

La app le pasa solo el texto del pedido y le quita las herramientas: no lee tus archivos ni corre comandos. Sin IA, todo lo demás funciona igual.

En `agentes/` hay 2 instrucciones listas para Claude Code, Codex o el agente que uses: una escribe el día de una marca y la otra decide qué aplicar de lo que guardas.

## Lo que trae además

```bash
node carruseles/hacer.mjs                 # láminas de 1080 × 1350 desde un JSON
python revisor/revisar.py piezas/*.json   # tus reglas, ejecutadas: si una falla, no se guarda
node server.mjs --sumar piezas/reel-12.json   # con la app abierta: entra como borrador, y tú apruebas
python transcribir/transcribir.py URL     # un video a texto, en tu PC (pip install faster-whisper yt-dlp, y ffmpeg)
```

![Láminas dibujadas desde un JSON](docs/laminas.jpg)

El revisor existe por algo que nos pasó: la regla «lo primero que se lee dice para quién es o qué gana, en 3 a 6 palabras» estaba escrita en un documento muy bonito, y los agentes la rompían igual. Una regla que nadie ejecuta no se cumple.

```
FALLA piezas/reel-12.json
   falla: el gancho habla de ti («Empecé con 3 clientes»): que diga para quién es o qué gana quien mira
   falla: lámina 3: la barra «Con plan» mide 10 y dice 42
```

## El método

Está adentro, en Configuración → Método: cuánto se queda la gente, contenido para que te encuentren y contenido para que te compren, los 10 pasos que recorre quien termina comprando, qué medir a las 72 horas y cómo pasar de un comentario a un cliente.

No es de nadie. Es cómo funcionan las redes y las ventas, contado simple. Pruébalo y quédate con lo que tus números confirmen.

## Lo que no hace

- No publica, no manda mensajes y no gasta dinero. Deja todo listo y decides tú.
- No conecta tu Google Calendar ni lee tus métricas: las anotas.
- No es para varias personas a la vez por internet. Escucha solo en tu computadora.
- Las 3 marcas de ejemplo son inventadas, con sus números y sus casos.
- Úsala para estudiar a otros, no para copiarlos. Respeta las condiciones de cada red.

## Pruebas

```bash
npm test
```

## Licencia

MIT. Cópiala, cámbiala y úsala para vender. Las letras se piden a Google Fonts.
