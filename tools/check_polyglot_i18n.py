#!/usr/bin/env python3
"""Check polyglot/i18n_src/<ui>.json against en.json: same keys, same placeholders, same array lengths."""
import json, re, sys, pathlib
D = pathlib.Path(__file__).resolve().parent.parent / 'polyglot' / 'i18n_src'
UIS = 'ja ko zh yue vi th id hi en de fr it es pt ru uk ar he sw'.split()
en = json.loads((D / 'en.json').read_text())
def flat(o, p=''):
    out = {}
    for k, v in o.items():
        if isinstance(v, dict): out.update(flat(v, p + k + '.'))
        else: out[p + k] = v
    return out
E = flat(en); bad = 0
for ui in (sys.argv[1:] or UIS):
    f = D / (ui + '.json')
    if not f.exists(): print(ui, 'MISSING'); bad += 1; continue
    try: X = flat(json.loads(f.read_text()))
    except Exception as e: print(ui, 'JSON', e); bad += 1; continue
    probs = [k for k in E if k not in X] + ['extra:' + k for k in X if k not in E]
    for k, v in E.items():
        if k not in X: continue
        a, b = X[k], v
        if type(a) != type(b) or (isinstance(a, list) and (len(a) != len(b) or not all(isinstance(s, str) and s.strip() for s in a))):
            probs.append('shape:' + k); continue
        if isinstance(a, str):
            if not a.strip(): probs.append('empty:' + k)
            if set(re.findall(r'\{\w+\}', a)) != set(re.findall(r'\{\w+\}', b)): probs.append('placeholder:' + k)
    print(ui, 'ok' if not probs else probs[:12]); bad += bool(probs)
sys.exit(1 if bad else 0)
