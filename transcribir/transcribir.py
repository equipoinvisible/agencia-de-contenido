r"""Transcribe reels de Instagram (o videos de YouTube/TikTok) con Whisper, en la PC.

Uso:
  python transcribir.py URL [URL ...] [--out carpeta]
  python transcribir.py --audio-url URL --nombre NOMBRE [--audio-url URL --nombre NOMBRE ...] [--out carpeta]

Qué hace con cada link de reel:
  1. Baja solo el audio con yt-dlp a una carpeta temporal nueva.
  2. Lo transcribe con faster-whisper (modelo "small", CPU), sin mandar nada afuera.
  3. Guarda un .md con autor, descripción y transcripción con tiempos.
  4. Borra el audio.

Los nombres propios salen mal a veces: revísalos.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request

import numpy as np
from faster_whisper import WhisperModel

FFMPEG = shutil.which("ffmpeg")
_model = None


def modelo():
    global _model
    if _model is None:
        _model = WhisperModel("small", device="cpu", compute_type="int8")
    return _model


def codigo(url):
    m = re.search(r"/(?:reel|reels|p|tv)/([A-Za-z0-9_-]+)", url)
    return m.group(1) if m else re.sub(r"\W+", "_", url)[-40:]


def bajar_audio(url, carpeta):
    import yt_dlp

    opts = {
        "format": "bestaudio/best",
        "outtmpl": os.path.join(carpeta, "audio.%(ext)s"),
        "quiet": True,
        "no_warnings": True,
        "noprogress": True,
        "noplaylist": True,
    }
    if FFMPEG:
        opts["ffmpeg_location"] = os.path.dirname(FFMPEG)
    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info(url, download=True)
    archivos = [f for f in os.listdir(carpeta) if f.startswith("audio.")]
    if not archivos:
        raise RuntimeError("yt-dlp no dejó ningún archivo")
    return os.path.join(carpeta, archivos[0]), info


def bajar_directo(url, carpeta):
    ruta = os.path.join(carpeta, "audio.mp4")
    with urllib.request.urlopen(url, timeout=30) as respuesta, open(ruta, "wb") as archivo:
        shutil.copyfileobj(respuesta, archivo)
    return ruta, {}


def audio_16k(ruta):
    """Decodifica con ffmpeg a 16 kHz mono (evita el lector de PyAV, que choca con algunas versiones)."""
    if not FFMPEG:
        return ruta
    out = subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-i", ruta, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(out, dtype=np.float32)


def transcribir(ruta):
    segs, info = modelo().transcribe(audio_16k(ruta), vad_filter=True, beam_size=5)
    lineas = []
    for s in segs:
        mm, ss = divmod(int(s.start), 60)
        lineas.append(f"[{mm:02d}:{ss:02d}] {s.text.strip()}")
    return lineas, info


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("urls", nargs="*")
    ap.add_argument("--audio-url", action="append", default=[])
    ap.add_argument("--nombre", action="append", default=[])
    ap.add_argument("--out", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "bandeja", "reels-transcritos"))
    a = ap.parse_intermixed_args()
    if len(a.audio_url) != len(a.nombre):
        ap.error("Se necesita un --nombre por cada --audio-url")
    if not a.urls and not a.audio_url:
        ap.error("Indica un enlace o un par --audio-url URL --nombre NOMBRE")
    for url, nombre in zip(a.audio_url, a.nombre):
        if urllib.parse.urlsplit(url).scheme not in ("http", "https"):
            ap.error("--audio-url requiere HTTP o HTTPS")
        if not nombre.strip() or re.search(r'[<>:"/\\|?*\x00-\x1f]', nombre) or nombre in (".", ".."):
            ap.error("--nombre debe ser un nombre de archivo sin ruta")
    os.makedirs(a.out, exist_ok=True)
    resumen = []
    trabajos = [(url, None) for url in a.urls]
    trabajos.extend(zip(a.audio_url, a.nombre))
    for url, nombre in trabajos:
        cod = nombre or codigo(url)
        enlace = url.split("?")[0]
        resumen_url = enlace if nombre else url
        tmp = tempfile.mkdtemp(prefix="reel_")
        t0 = time.time()
        try:
            ruta, info = bajar_directo(url, tmp) if nombre else bajar_audio(url, tmp)
            lineas, tinfo = transcribir(ruta)
            autor = info.get("uploader") or info.get("channel") or ""
            usuario = info.get("uploader_id") or info.get("channel_id") or ""
            desc = (info.get("description") or "").strip()
            md = [
                f"# Reel {cod}",
                "",
                f"- Link: {enlace}",
                *([] if nombre else [f"- Autor: {autor} ({usuario})"]),
                f"- Duración: {round(tinfo.duration)} s · idioma detectado: {tinfo.language}",
                *([] if nombre else [f"- Likes: {info.get('like_count')} · comentarios: {info.get('comment_count')}"]),
                f"- Transcrito: {time.strftime('%d/%m/%Y %H:%M')} con Whisper small",
                "",
                *([] if nombre else ["## Descripción", "", desc or "(sin descripción)", ""]),
                "## Transcripción",
                "",
                *(lineas or ["(sin voz: solo música o texto en pantalla)"]),
                "",
            ]
            destino = os.path.join(a.out, f"{cod}.md")
            with open(destino, "w", encoding="utf-8") as f:
                f.write("\n".join(md))
            resumen.append({"url": resumen_url, "ok": True, "archivo": os.path.abspath(destino), "seg": round(time.time() - t0)})
            print(f"OK {cod} ({round(time.time() - t0)} s) -> {destino}", flush=True)
        except Exception as e:  # sigue con el próximo link
            resumen.append({"url": resumen_url, "ok": False, "error": str(e)[:300]})
            print(f"ERROR {cod}: {str(e)[:300]}", flush=True)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    print(json.dumps(resumen, ensure_ascii=False))


if __name__ == "__main__":
    sys.exit(main())
