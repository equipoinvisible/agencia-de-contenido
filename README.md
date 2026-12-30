# Agencia de contenido

**English** · [Español](README.es.md)

**Your brands' content agency, on your computer: what to publish, what to record, how to close the sale, and a team of agents that drafts. You approve.**

The app is in English and Spanish. It follows your system, or add `--lang en` or `--lang es`. You can also switch in Settings.

![Agencia de contenido](docs/agencia-en.gif)

| Section | What it handles |
|---|---|
| **Week** | One profile per brand, with its daily pieces, stories, 4 highlights, ads, offer, campaign, and case studies |
| **Film** | The week's scripts in order, with a large-text reading mode, and the photo shoot |
| **Calendar** | All your brands together, by month or by week |
| **Closing** | The call guide: questions, objections, signals, a sheet for each person, and call notes |
| **Classes** | Slides for your live class, with a timer and notes only you see |
| **Settings** | The full method, the idea bank, the formats that performed 3x better, and your references |

## Try it in a minute

You need Node 22+. Nothing to install.

```bash
git clone https://github.com/equipoinvisible/agencia-de-contenido && cd agencia-de-contenido
node server.mjs            # opens http://127.0.0.1:4173 with 3 made-up brands
```

When you want to use it with your own:

1. Edit `web/config.en.js` (or `web/config.js` if you use it in Spanish): your brands, their colors, who they help, and what they never say.
2. `node server.mjs --nuevo` saves a backup of what is there and starts with an empty database.

Everything you write is saved to `datos/mio.json`, on your computer. `datos/mio*.json` is in `.gitignore` (this does not affect already-tracked files); the example files in `datos/` are included in the repository. Check which files you are about to push.

## Which AI it uses

Whichever one you already have in your terminal. If Claude Code is installed, the app finds it automatically and can draft ideas, rework a piece, or review a call. Another AI:

```bash
AGENCIA_IA="mi-comando --su-modo" node server.mjs
```

The app only passes the prompt text and strips its tools: it cannot read your files or run commands. Without AI, everything else works the same.

In `agentes/` there are 2 ready-to-use instruction sets for Claude Code, Codex, or whichever agent you use: one writes a brand's day and the other decides what to apply from what you save. The English ones are in `agentes/en/`.

## What else is included

```bash
node carruseles/hacer.mjs                 # 1080 × 1350 slides from a JSON
python revisor/revisar.py piezas/*.json   # your rules, executed: if one fails, it is not saved
node server.mjs --sumar piezas/reel-12.json   # with the app open: enters as a draft, and you approve
python transcribir/transcribir.py URL     # a video to text, on your PC (pip install faster-whisper yt-dlp, and ffmpeg)
```

![Slides drawn from a JSON](docs/laminas.jpg)

The reviewer exists because of something that happened to us: the rule "the first thing read says who it is for or what they gain, in 3 to 6 words" was written in a very nice document, and the agents broke it anyway. A rule nobody executes does not get followed.

```
FALLA piezas/reel-12.json
   falla: el gancho habla de ti («Empecé con 3 clientes»): que diga para quién es o qué gana quien mira
   falla: lámina 3: la barra «Con plan» mide 10 y dice 42
```

## The method

It is inside the app, under Settings → Method: how long people stay, content to get found and content to get bought from, the 10 steps someone goes through before buying, what to measure at 72 hours, and how to turn a comment into a client.

It does not belong to anyone. It is how social media and sales work, explained simply. Try it and keep what your numbers confirm.

## What it does not do

- It does not publish, send messages, or spend money. It gets everything ready and you decide.
- It does not connect to your Google Calendar or read your metrics: you log them yourself.
- It is not meant for multiple people over the internet. It only listens on your computer.
- The 3 example brands are made up, along with their numbers and case studies.
- Use it to study others, not to copy them. Respect each platform's terms.

## Tests

```bash
npm test
```

## License

MIT. Copy it, change it, and use it to sell. Fonts are loaded from Google Fonts.
