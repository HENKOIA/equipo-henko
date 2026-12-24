#!/usr/bin/env python3
"""Genera mx/index.html (versión México: pesos, checkout MXN, español mexicano) a partir de index.html.
Correr después de cada cambio en index.html:  python3 tools/build_mx.py"""
import re, sys, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
s = (raiz / 'index.html').read_text()
faltan = []
def rep(viejo, nuevo, n=None):
    global s
    c = s.count(viejo)
    if c == 0 or (n is not None and c != n):
        faltan.append(f'{c}× {viejo[:70]!r}')
        return
    s = s.replace(viejo, nuevo)
def sub(pat, nuevo):
    global s
    s2, c = re.subn(pat, nuevo, s)
    if not c: faltan.append(f'regex {pat!r}')
    s = s2

# 1 · rutas relativas → absolutas (la página vive en /mx/)
sub(r'(src|href|poster)="(?!https?:|mailto:|tel:|#|/|data:|\')([^"]+)"', r'\1="/\2"')
sub(r'url\((?!https?:|data:|/)([^)]+)\)', r'url(/\1)')
sub(r'data-audio="(?!/|https?:)', 'data-audio="/')
sub(r'<label class="suma" id="suma">.*?</label>', '<label class="suma" id="suma" hidden><input type="checkbox" id="pack"></label>')
rep('<html lang="es">', '<html lang="es-MX">', 1)

# 2 · precios: todo en pesos
rep("const CHECKOUT = 'https://whop.com/checkout/plan_wX0Y7d6sv4wAC/';", "const CHECKOUT = 'https://whop.com/checkout/plan_BTWX3sJa5SL5o/'; // MÉXICO: $497 MXN pago único, OXXO, SPEI y 3 meses.", 1)
rep("const CHECKOUT_PACK = 'https://whop.com/checkout/plan_QGAKchrTSzTcp/';", "const CHECKOUT_PACK = ''; // México: sin el bono de calendario por ahora", 1)
rep("const CHECKOUT_LLAMADA = 'https://whop.com/checkout/plan_ObsL89cchvNLh/';", "const CHECKOUT_LLAMADA = ''; // México: sin upsell en dólares", 1)
rep("const MX = /^America", "const MX = true || /^America", 1)
rep("document.querySelectorAll('[data-total]').forEach(e => e.textContent = MX ? `USD ${v} · ≈ ${MXN[v].total} MXN` : `USD ${v}`);",
    "document.querySelectorAll('[data-total]').forEach(e => e.textContent = '$497 MXN');", 1)
rep("document.querySelectorAll('[data-total-big]').forEach(e => e.textContent = `USD ${v}`);",
    "document.querySelectorAll('[data-total-big]').forEach(e => e.innerHTML = '<s class=\"tach\">$997</s> $497 MXN');", 1)
rep("mx.textContent = `≈ ${MXN[v].total} MXN · o 3 cuotas de ~${MXN[v].cuota} MXN con tarjeta`;",
    "mx.textContent = 'o 3 meses de $175 con tarjeta · también en OXXO o por SPEI';", 1)
rep("c.textContent = MX ? (conPack() ? '≈ 758 MXN · o 3 cuotas de ~267' : '≈ 553 MXN · o 3 cuotas de ~195') : '';",
    "c.textContent = 'o 3 meses de $175 · OXXO · SPEI';", 1)
rep('<b data-total-big>USD 27</b>', '<b data-total-big><s class="tach">$997</s> $497 MXN</b>', 1)
rep('<strong data-total-big>USD 27</strong>', '<strong data-total-big><s class="tach">$997</s> $497 MXN</strong>', 1)
rep('<span data-total>USD 27</span>', '<span data-total>$497 MXN</span>')
rep('<strong class="si-vio">USD 27</strong>', '<strong class="si-vio">$497 MXN</strong>', 1)
rep("fbq('track','ViewContent',{content_name:'Equipo de agentes',value:27,currency:'USD'});", "fbq('track','ViewContent',{content_name:'Equipo de agentes',value:497,currency:'MXN'});", 1)
rep("value:conPack() ? 37 : 27,currency:'USD',variante", "value:497,currency:'MXN',variante", 1)
rep("value:(q.get('pack') === '1' || localStorage.getItem('henko_valor') === '37') ? 37 : 27, currency:'USD'", "value:497, currency:'MXN'", 1)
# testimonios de revendedores: dólares → pesos (a ~$20 por dólar)
for usd, mxn in [('+USD 62.000', '+$1.24 millones'), ('+USD 43.000', '+$860 mil'), ('+USD 32.000', '+$640 mil'), ('+USD 24.000', '+$480 mil')]:
    rep(f'<div class="num">{usd}</div>', f'<div class="num">{mxn}</div>', 1)
rep('13 de ellos en un solo mes (USD 23.600)', '13 de ellos en un solo mes ($472 mil)', 1)
rep('usamos el ticket promedio de USD 1.000.', 'usamos el ticket promedio de $20 mil. Montos convertidos a pesos mexicanos.', 1)

# 3 · español de México
rep('te devolvemos el dinero', 'te regresamos tu dinero')
rep('te devolvemos el 100 %', 'te regresamos el 100 %', 1)
rep('pedir la devolución sin preguntas', 'pedir tu reembolso sin preguntas', 1)
rep('para dejarlo andando', 'para dejarlo funcionando', 1)
rep('Tu equipo ya está andando', 'Tu equipo ya está funcionando', 1)
rep('lo dejamos andando', 'lo dejamos funcionando')
rep('te dejaron colgado con una entrega', 'te quedaron mal con una entrega', 1)
rep('y en cada pieza se te va el margen', 'y en cada pieza se te va la lana', 1)
rep('Dinero, pero no tiempo para crecer', 'Lana, pero no tiempo para crecer', 1)
rep('Buscas un curso para mirar', 'Buscas un curso para ver', 1)
rep('Familias del barrio', 'Familias de la colonia', 1)
rep('Clínica dental del barrio', 'Clínica dental de la colonia', 1)
rep('del rubro', 'del giro')
rep('en su rubro', 'en su giro', 1)
rep('con su rubro y', 'con su giro y', 1)
rep('Recibes los agentes apenas se confirma el pago', 'Recibes los agentes en cuanto se confirma el pago', 1)

# 4 · medición: marcar México
rep("variante: v || '',", "variante: 'mx-' + (v || ''),", 1)
rep("try{ window.clarity && clarity('set','variante',v); }catch(e){}", "try{ window.clarity && clarity('set','variante',v); clarity('set','pais','mx'); }catch(e){}", 1)
rep('</style>', '.tach{opacity:.5;font-size:.55em;font-weight:600;margin-right:.3em;text-decoration-thickness:2px}\n</style>', None) if False else None
s = s.replace('</style>', '.tach{opacity:.5;font-size:.55em;font-weight:600;margin-right:.3em;text-decoration-thickness:2px}\n</style>', 1)

if faltan:
    print('NO SE ENCONTRÓ (revisar el script):'); print('\n'.join(faltan)); sys.exit(1)
for k in ['USD', 'dólares', 'andando', 'rubro', 'devolvemos']:
    for m in re.finditer(k, s):
        linea = s.count('\n', 0, m.start()) + 1
        print(f'queda «{k}» en línea {linea}: {s[max(0,m.start()-60):m.start()+40]!r}')
(raiz / 'mx').mkdir(exist_ok=True)
(raiz / 'mx' / 'index.html').write_text(s)
print('ok → mx/index.html')
