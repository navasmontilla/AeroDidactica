# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Compara resultados de validacion recien calculados con los guardados en datos/.
# uso: python3 compara_validacion.py nuevo.json guardado.json [etiqueta]
# o, para un directorio de run.js: python3 compara_validacion.py --dir /tmp/rv/A ../datos
import json, sys, os, math

IGN = {'wall_s', 't0', 'fecha', 'date', 'ms', 'tiempo_s', 'elapsed'}

def leaves(a, b, path, out):
    if isinstance(a, dict) and isinstance(b, dict):
        for k in set(a) | set(b):
            if k in IGN:
                continue
            if k not in b:      # campo que el arnes actual anade y el fichero guardado no tenia
                out['extra'].append(path + '/' + k)
                continue
            if k not in a:
                out['struct'].append(path + '/' + k)
                continue
            leaves(a[k], b[k], path + '/' + k, out)
    elif isinstance(a, list) and isinstance(b, list):
        if len(a) != len(b):
            out['struct'].append(f'{path} (longitud {len(a)} frente a {len(b)})')
        for i, (x, y) in enumerate(zip(a, b)):
            leaves(x, y, f'{path}[{i}]', out)
    elif isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool):
        if a is None or b is None:
            return
        if (isinstance(a, float) and math.isnan(a)) and (isinstance(b, float) and math.isnan(b)):
            return
        d = abs(a - b)
        r = d / max(abs(a), abs(b), 1e-12)
        out['n'] += 1
        if d > out['maxd'][0]:
            out['maxd'] = (d, path, a, b)
        if r > 1e-9 and d > 1e-12:
            out['dif'] += 1
            if r > out['maxr'][0]:
                out['maxr'] = (r, path, a, b)
    else:
        if a != b and not (a is None and b is None):
            out['other'].append(f'{path}: {str(a)[:40]} / {str(b)[:40]}')

def compare(a, b):
    out = {'n': 0, 'dif': 0, 'maxd': (0, '', 0, 0), 'maxr': (0, '', 0, 0), 'struct': [], 'other': [], 'extra': []}
    leaves(a, b, '', out)
    return out

def report(tag, o):
    ok = o['dif'] == 0 and not o['struct'] and not o['other']
    s = f"{'IGUAL ' if ok else 'DIFIERE'} {tag:34s} {o['n']:6d} valores"
    if not ok:
        s += f"  distintos {o['dif']}  max rel {o['maxr'][0]:.2e} en {o['maxr'][1]} ({o['maxr'][2]} / {o['maxr'][3]})"
        if o['struct']:
            s += f"  estructura: {o['struct'][:3]}"
        if o['other']:
            s += f"  texto: {o['other'][:2]}"
    if o['extra']:
        s += f"  (campos nuevos sin referencia: {', '.join(o['extra'][:3])})"
    print(s)
    return ok

if __name__ == '__main__':
    if sys.argv[1] == '--dir':
        new, old = sys.argv[2], sys.argv[3]
        nok = 0; tot = 0
        for f in sorted(os.listdir(new)):
            if not f.endswith('.json'):
                continue
            cand = [os.path.join(old, f), os.path.join(old, 'giro', f)]
            g = next((c for c in cand if os.path.exists(c)), None)
            if not g:
                print('SIN REF', f); continue
            tot += 1
            nok += report(f[:-5], compare(json.load(open(os.path.join(new, f))), json.load(open(g))))
        print(f'iguales {nok} de {tot}')
    else:
        a, b = json.load(open(sys.argv[1])), json.load(open(sys.argv[2]))
        report(sys.argv[3] if len(sys.argv) > 3 else os.path.basename(sys.argv[1]), compare(a, b))
