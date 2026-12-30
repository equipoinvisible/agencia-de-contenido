"""Revisa guiones y carruseles contra tus reglas, antes de grabarlos o publicarlos.

  python revisor/revisar.py piezas/*.json [--reglas revisor/reglas.json]

Sale con 1 si hay FALLAS. Sirve como candado para un agente de IA: «no guardes una pieza que no pase».
Una regla que solo está escrita en un documento no se cumple. Una que se ejecuta, sí.
"""
import argparse, datetime, glob, json, locale, os, pathlib, re, sys

MESES = {m: i + 1 for i, m in enumerate('enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split())}
PRIMERA = re.compile(r'^(yo|mi|mis|jugaba|estaba|ten[ií]a|era|fui|empec[eé]|dej[eé]|pas[eé])(?!\w)', re.I)
GRAFICOS = {'barras', 'numero', 'rango', 'tabla', 'linea', 'personas'}


def palabras(t):
    return len([x for x in str(t or '').split() if re.search(r'\w', x)])


def revisar(p, r, idioma="es"):
    """Devuelve (fallas, avisos)."""
    def t(es, en):
        return es if idioma == "es" else en
    motivos = {"un dato sin comprobar":"an unverified claim", "una promesa médica":"a medical promise", "urgencia falsa":"false urgency"}
    f, a = [], []
    laminas, escenas = p.get('slides') or [], p.get('escenas') or []
    lee = (laminas[0].get('t') if laminas else escenas[0].get('pantalla') if escenas else '') or ''
    n, g = palabras(lee), r['gancho']
    if not g['min'] <= n <= g['max']:
        f.append(t(f'lo primero que se lee tiene {n} palabras («{lee}»): van de {g["min"]} a {g["max"]}', f'first text has {n} words (“{lee}”), expected {g["min"]} to {g["max"]}'))
    if not g['en_primera_persona'] and PRIMERA.search(lee):
        f.append(t(f'el gancho habla de ti («{lee}»): que diga para quién es o qué gana quien mira', f'the hook is about you (“{lee}”). Say who it is for or what they gain'))
    for k in r['obligatorio']:
        if not p.get(k):
            f.append(t('falta ' + k, 'missing ' + k))
    visible = json.dumps([p.get(k) for k in ('gancho', 'caption', 'cta', 'slides', 'escenas')], ensure_ascii=False)
    for x in r['prohibido']:
        m = re.search(x['patron'], visible, re.I)
        if m:
            f.append(t(f'tiene {x["que"]}: «{m[0]}»', f'contains {motivos.get(x["que"], x["que"])}: “{m[0]}”'))
    if laminas:
        q = r['laminas']
        if not q['min'] <= len(laminas) <= q['max']:
            f.append(t(f'{len(laminas)} láminas: van de {q["min"]} a {q["max"]}', f'{len(laminas)} slides, expected {q["min"]} to {q["max"]}'))
        dibujos = {(s.get('v') or {}).get('t') for s in laminas}
        if r['cita_un_estudio_y_lo_muestra'] and re.search(r'pubmed|doi\.org', json.dumps(p.get('fuentes') or [])):
            if 'estudio' not in dibujos:
                f.append(t('cita un estudio y no muestra su ficha', 'cites a study without showing its details'))
            if not dibujos & GRAFICOS:
                a.append(t('cita un estudio y no dibuja sus números', 'cites a study without charting the numbers'))
        for i, s in enumerate(laminas, 1):  # Una barra corta para un número grande miente.
            v = s.get('v') or {}
            for fila in v.get('d') or [] if v.get('t') == 'barras' else []:
                m = re.search(r'\d+(?:[.,]\d+)?', str(fila[2]).replace('.', '') if re.search(r'\d\.\d{3}', str(fila[2])) else str(fila[2]))
                if m and abs(float(m[0].replace(',', '.')) - float(fila[1])) > .01 * max(1, abs(float(fila[1]))):
                    f.append(t(f'lámina {i}: la barra «{fila[0]}» mide {fila[1]} y dice {fila[2]}', f'slide {i}: bar “{fila[0]}” measures {fila[1]} but says {fila[2]}'))
    if escenas:
        w, q = palabras(' '.join(str(e.get('dice') or '') for e in escenas)), r['guion']
        if w > q['palabras_max']:
            f.append(t(f'{w} palabras habladas: máximo {q["palabras_max"]}', f'{w} spoken words, maximum {q["palabras_max"]}'))
        elif w < q['palabras_min']:
            a.append(t(f'{w} palabras habladas: es corto', f'{w} spoken words, too short'))
    try:
        dia = datetime.date.fromisoformat(p.get('fecha') or '')
    except ValueError:
        return f, a
    for d, m in re.findall(r'(\d{1,2}) de (' + '|'.join(MESES) + r')(?!\w)', visible, re.I):
        for y in (dia.year - 1, dia.year):
            try:
                pasado = (dia - datetime.date(y, MESES[m.lower()], int(d))).days
            except ValueError:
                continue
            if 0 < pasado <= 45:
                a.append(t(f'sale el {dia} y habla del {d} de {m}, que ya pasó', f'scheduled for {dia} but mentions {datetime.date(y, MESES[m.lower()], int(d))}, already past'))
    return f, a


def main(arg):
    parser = argparse.ArgumentParser(add_help=False)
    parser.add_argument('--lang')
    parser.add_argument('--reglas', type=pathlib.Path, default=pathlib.Path(__file__).with_name('reglas.json'))
    opts, archivos = parser.parse_known_args(arg)
    sistema = locale.getlocale()[0] or 'en'
    lang = opts.lang or os.getenv('AGENCIA_IDIOMA') or ('es' if sistema.startswith('Spanish') else sistema)
    es = lang.lower().startswith('es')
    r = json.loads(opts.reglas.read_text(encoding='utf-8'))
    rutas = [x for a in archivos for x in sorted(glob.glob(a))]
    if not rutas:
        sys.exit(__doc__ if es else 'Usage: python revisor/revisar.py piezas/*.json [--reglas rules.json] [--lang en|es]')
    malas = 0
    for ruta in rutas:
        f, a = revisar(json.loads(pathlib.Path(ruta).read_text(encoding='utf-8-sig')), r, 'es' if es else 'en')
        malas += bool(f)
        print((('FALLA ' if f else 'BIEN  ') if es else ('FAIL  ' if f else 'PASS  ')) + ruta)
        error, aviso = ('falla','aviso') if es else ('error','warning')
        print(''.join(f'   {error}: {x}\n' for x in f) + ''.join(f'   {aviso}: {x}\n' for x in a), end='')
    print(f'\n{len(rutas)} revisadas, {malas} con fallas.' if es else f'\n{len(rutas)} checked, {malas} failed.')
    return 1 if malas else 0


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    sys.exit(main(sys.argv[1:]))
