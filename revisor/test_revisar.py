import json, pathlib, sys, unittest
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from revisar import revisar

AQUI = pathlib.Path(__file__).parent
R = json.loads((AQUI / 'reglas.json').read_text(encoding='utf-8'))
BIEN = json.loads((AQUI.parent / 'piezas/ejemplo-mensajes.json').read_text(encoding='utf-8'))


class Reglas(unittest.TestCase):
    def fallas(self, **cambios):
        return ' | '.join(revisar({**json.loads(json.dumps(BIEN)), **cambios}, R)[0])

    def test_ingles(self):
        self.assertIn('missing cta', revisar({**BIEN, 'cta':''}, R, 'en')[0])

    def test_el_ejemplo_pasa(self):
        self.assertEqual(self.fallas(), '')

    def test_gancho_largo_o_sobre_uno_mismo(self):
        self.assertIn('van de 3 a 6', self.fallas(slides=[{'t': 'Esto es un gancho que nadie va a leer completo'}] + BIEN['slides'][1:]))
        self.assertIn('habla de ti', self.fallas(slides=[{'t': 'Jugaba 12 horas al día'}] + BIEN['slides'][1:]))

    def test_palabras_prohibidas_y_campos(self):
        self.assertIn('urgencia falsa', self.fallas(caption='Últimos cupos'))
        self.assertIn('falta cta', self.fallas(cta=''))

    def test_estudio_sin_ficha(self):
        self.assertIn('no muestra su ficha', self.fallas(fuentes=[{'url': 'https://doi.org/x'}]))

    def test_barra_que_miente(self):
        l = json.loads(json.dumps(BIEN['slides']))
        l[1]['v']['d'][0][1] = 10
        self.assertIn('mide 10 y dice 42', self.fallas(slides=l))


if __name__ == '__main__':
    unittest.main()
