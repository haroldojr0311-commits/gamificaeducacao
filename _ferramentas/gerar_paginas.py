#!/usr/bin/env python3
"""Gera as páginas públicas do site a partir de turma/jogos.js:
   catalogo/ (lista e uma página por aplicação), como-funciona.html, privacidade.html,
   termos.html, sitemap.xml e robots.txt.  Rode sempre que o catálogo mudar:
       python3 _ferramentas/gerar_paginas.py
"""
import json, os, re, subprocess, html, datetime, urllib.parse

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://gamificaeducacao.com.br'
ZAP = '5515988026805'
HOJE = datetime.date.today().isoformat()

J = json.loads(subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.JOGOS))",
                               os.path.join(RAIZ, 'turma', 'jogos.js')], capture_output=True, text=True, check=True).stdout)
J.pop('demo-porcentagem', None)
# itens ocultados pelo administrador no portal: não entram no catálogo público nem na contagem
OCULTOS_PUBLICO = ['soap-express-esf']
for _k in OCULTOS_PUBLICO: J.pop(_k, None)
e = lambda s: html.escape(str(s or ''), quote=True)
def tipo(v): return v.get('tipo') or ('ferramenta' if v.get('ferramenta') else 'jogo')
NOME_TIPO = {'jogo': 'Jogo', 'simulador': 'Simulador', 'ferramenta': 'Ferramenta do professor', 'livro': 'Livro digital'}
ICONE_TIPO = {'jogo': '🎮', 'simulador': '🔬', 'ferramenta': '🧰', 'livro': '📖'}
COR = {'amarelo': '#ffe27a', 'coral': '#ffb4a6', 'verde': '#a6e4c6', 'azul': '#b9d4ff', 'lilas': '#d8c9ff', 'laranja': '#ffc88a'}
NIVEIS = ['Fundamental 1', 'Fundamental 2', 'Ensino Médio', 'Superior']
# grupos: itens parecidos aparecem em um cartão só (window.GRUPOS em turma/jogos.js); as páginas dos itens continuam existindo
_node = lambda arq, var: json.loads(subprocess.run(['node', '-e', f"global.window={{}};require(process.argv[1]);console.log(JSON.stringify(window.{var}))",
                               os.path.join(RAIZ, 'turma', arq)], capture_output=True, text=True, check=True).stdout)
GRUPOS = _node('jogos.js', 'GRUPOS'); TRILHAS = _node('trilhas.js', 'TRILHAS')
EM_GRUPO = {i: g for g, v in GRUPOS.items() for i in v['itens']}
for _g, _v in GRUPOS.items():
    assert _g not in J, 'grupo com id de item: ' + _g
    _its = [J[i] for i in _v['itens']]
    _v['nivel'] = [n for n in NIVEIS if any(n in i.get('nivel', []) for i in _its)]
    _v['bncc'] = sorted({c for i in _its for c in i.get('bncc', []) or []})
    _v['extra'] = ' '.join(i['nome'] + ' ' + i.get('tema', '') for i in _its)
VIS = {**{k: v for k, v in J.items() if k not in EM_GRUPO}, **GRUPOS}   # o que o visitante vê no catálogo
cont = {t: sum(1 for v in VIS.values() if tipo(v) == t) for t in NOME_TIPO}
LIVROS = cont['livro']
TOTAL = len(VIS) - LIVROS

# fontes próprias (pasta fontes/): sem depender do Google, mais rápido e sem enviar dados do visitante
CSS = open(os.path.join(RAIZ, 'fontes', 'fontes.css'), encoding='utf-8').read() + """
:root{--chao:#f3f6fb;--q:rgba(47,91,170,.11);--tinta:#1d2b53;--tinta2:#55627f;--linha:#d9e1ee;--marca:#ffd23f;--azul:#2f63d6;--verde:#12865f;--fd:'Fredoka','Nunito',system-ui,sans-serif;--fc:'Nunito',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
*{box-sizing:border-box}html,body{margin:0}
body{background-color:var(--chao);background-image:linear-gradient(var(--q) 1px,transparent 1px),linear-gradient(90deg,var(--q) 1px,transparent 1px);background-size:26px 26px;color:var(--tinta);font-family:var(--fc);font-size:17px;line-height:1.6}
h1,h2,h3{font-family:var(--fd);font-weight:600;line-height:1.2;margin:0 0 10px}
a{color:var(--azul)}
.topo{background:linear-gradient(135deg,#1d2b53,#2f4aa0);color:#fff;padding:14px 16px}
.topo .in{max-width:1080px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.topo a.marca{color:#fff;text-decoration:none;font-family:var(--fd);font-size:1.5rem;font-weight:700}.topo a.marca span{color:var(--marca)}
.topo nav{display:flex;gap:6px;flex-wrap:wrap}
.topo nav a{color:#fff;text-decoration:none;font-weight:800;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.12);font-size:15px}
.topo nav a.cta{background:var(--marca);color:#1d2b53}
main{max-width:1080px;margin:0 auto;padding:22px 16px 40px}
.card{background:#fff;border:2px solid var(--linha);border-radius:18px;padding:22px;margin-bottom:18px}
.hero{text-align:center;padding:30px 20px}
.hero h1{font-size:clamp(1.8rem,4.5vw,2.8rem)}
.sub{color:var(--tinta2)}
.numeros{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:18px 0 0}
.numeros div{background:#f7f9fd;border:2px solid var(--linha);border-radius:14px;padding:12px;text-align:center}
.numeros b{display:block;font-family:var(--fd);font-size:2.2rem;line-height:1.1}
.bt{display:inline-block;text-decoration:none;font-weight:800;border-radius:14px;padding:13px 20px;background:var(--marca);color:#1d2b53;border:2px solid #e0ad00;box-shadow:0 3px 0 #e0ad00;margin:4px}
.bt.sec{background:#fff;border-color:var(--linha);box-shadow:0 3px 0 var(--linha)}
.grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.item{position:relative;display:flex;flex-direction:column;background:#fff;border:2px solid var(--linha);border-radius:14px;overflow:hidden;text-decoration:none;color:var(--tinta);transition:transform .15s}
.item:hover{transform:translateY(-3px)}
.item .nota{height:104px;display:grid;place-items:center;font-size:50px;position:relative;line-height:1}
.item .c{padding:10px 14px 14px;display:flex;flex-direction:column;gap:4px;flex:1}
.item .tema{align-self:flex-start;font-size:12px;font-weight:800;color:var(--tinta2);background:#eef2fb;border-radius:99px;padding:2px 9px;line-height:1.5}
.item h3{font-size:1.05rem;margin:2px 0 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.item p{margin:0;font-size:14px;color:var(--tinta2);line-height:1.45;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.item .mais{margin-top:auto;padding-top:6px;font-size:13px;font-weight:800;color:var(--azul)}
.item:hover,.item:focus-visible{border-color:#9db4e6;box-shadow:0 8px 22px rgba(29,43,83,.10)}
.busca{display:flex;gap:8px;align-items:center;margin:0 0 14px;position:relative}
.busca input{flex:1;font:inherit;font-size:17px;padding:13px 14px 13px 44px;border:2px solid var(--linha);border-radius:14px;background:#fff;color:var(--tinta);min-width:0}
.busca input:focus{outline:3px solid #2f63d6;outline-offset:1px;border-color:#2f63d6}
.busca::before{content:'🔎';position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.busca button{font:inherit;font-weight:800;border:2px solid var(--linha);background:#fff;border-radius:12px;padding:10px 14px;cursor:pointer;color:var(--tinta)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.item[hidden],.vazio[hidden],.busca button[hidden]{display:none}
.contagem{font-weight:800;color:var(--tinta2);font-size:14px;margin:0 0 12px}
.vazio{text-align:center;padding:30px 10px;color:var(--tinta2)}.vazio b{display:block;font-size:2rem}
@media(max-width:700px){.topo nav{flex-wrap:nowrap;overflow-x:auto;width:100%;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding-bottom:2px}.topo nav::-webkit-scrollbar{display:none}.topo nav a{white-space:nowrap;flex:none}.topo nav a.cta{order:-1}}
@media(max-width:600px){.grade{grid-template-columns:1fr;gap:10px}.item{flex-direction:row;min-height:118px}.item .nota{width:96px;height:auto;flex:none;font-size:40px}.item .nota:has(img.cap){height:auto}.item .c{padding:10px 12px 12px}.item p{-webkit-line-clamp:2}.item .mais{display:none}.item .selo-demo{top:auto;bottom:6px;right:auto;left:6px;font-size:.65rem;padding:2px 7px}
}
.filtros{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}
.filtros button{font:inherit;font-weight:800;font-size:14px;border:2px solid var(--linha);background:#fff;border-radius:999px;padding:6px 12px;cursor:pointer;color:var(--tinta)}
.filtros button[aria-pressed=true]{background:#1d2b53;color:#fff;border-color:#1d2b53}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
.tag{background:#eef2ff;border-radius:999px;padding:3px 11px;font-weight:800;font-size:14px}
.nota{position:relative;overflow:hidden}.nota img.cap{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}.item .nota:has(img.cap){font-size:0;height:120px}
figure.captura{margin:16px 0}figure.captura img{display:block;width:100%;max-width:640px;height:auto;border-radius:14px;border:2px solid var(--linha)}figure.captura figcaption{font-size:.9rem;font-weight:700;color:var(--tinta2);margin-top:6px}
.sobre{display:grid;grid-template-columns:220px minmax(0,1fr);gap:24px;align-items:center}.sobre img{width:100%;height:auto;border-radius:50%;border:5px solid var(--marca);display:block}
.sobre h1{margin:0 0 4px}.sobre .cargo{font-weight:800;color:var(--tinta2);margin:0 0 12px}
@media(max-width:600px){.sobre{grid-template-columns:1fr;text-align:center}.sobre img{max-width:180px;margin:0 auto}}
.cab-app{display:grid;grid-template-columns:130px minmax(0,1fr);gap:20px;align-items:center}
.cab-app .nota{height:130px;border-radius:16px;display:grid;place-items:center;font-size:64px}
@media(max-width:600px){.cab-app{grid-template-columns:1fr}.cab-app .nota{height:100px}}
details{border:2px solid var(--linha);border-radius:14px;padding:12px 16px;margin-bottom:10px;background:#fff}
details summary{font-weight:800;cursor:pointer}
details p{margin:8px 0 0}
.passos{counter-reset:p;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.passos div{background:#f7f9fd;border:2px solid var(--linha);border-radius:14px;padding:14px;position:relative;padding-top:42px}
.passos div::before{counter-increment:p;content:counter(p);position:absolute;left:14px;top:10px;width:28px;height:28px;border-radius:50%;background:var(--marca);font-weight:900;display:grid;place-items:center}
.legal h2{font-size:1.25rem;margin-top:22px}.legal li{margin:4px 0}
footer{text-align:center;color:var(--tinta2);font-size:14px;padding:20px 16px 30px}
footer a{margin:0 6px}
.pular{position:absolute;left:-9999px;top:8px;background:#ffd23f;color:#1d2b53;font-weight:800;padding:10px 16px;border-radius:12px;z-index:100;text-decoration:none}
.pular:focus{left:8px}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid #2f63d6;outline-offset:2px}
.topo a:focus-visible{outline-color:#ffd23f}
button.bt{font:inherit;cursor:pointer}
.selo-demo{position:absolute;top:8px;right:8px;z-index:2;background:#12865f;color:#fff;font-weight:800;font-size:.75rem;padding:4px 10px;border-radius:999px}
.form label{display:block;font-weight:800;margin-top:12px}
.form input[type=text],.form input[type=email],.form textarea{width:100%;font:inherit;padding:12px;border:2px solid var(--linha);border-radius:12px;background:#fff;color:var(--tinta)}
.form textarea{min-height:110px;resize:vertical}
.form .check{display:flex;gap:10px;align-items:flex-start;font-weight:600}
.form .check input{margin-top:6px;width:20px;height:20px;flex:none}
.form .hp{position:absolute;left:-9999px;height:0;overflow:hidden}
.form .bt{margin-top:14px}
.status{margin:10px 0 0;font-weight:700;min-height:1.4em}.status.ok{color:#0b6b4a}.status.erro{color:#b3261e}
.compartilhar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px}
.compartilhar .ok{font-weight:800;color:#0b6b4a}
.share-menu{width:100%;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.share-menu[hidden]{display:none}
.share-menu a,.share-menu button{font:inherit;font-weight:700;border:2px solid var(--linha);border-radius:12px;padding:9px 12px;background:#fff;color:inherit;text-decoration:none;cursor:pointer}
.novi{display:grid;gap:12px}.novi article{border:2px solid var(--linha);border-radius:16px;padding:14px 16px;background:#fff}
.novi time{font-size:.85rem;font-weight:800;color:var(--tinta2)}.novi h3{margin:4px 0}.novi p{margin:6px 0 0}
@media(max-width:600px){.card .filtros{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -22px 12px;padding:2px 22px}.card .filtros::-webkit-scrollbar{display:none}.filtros button{white-space:nowrap;flex:none}
.hero{padding:22px 16px}.numeros{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}.numeros div{flex:1 1 88px;padding:8px 2px;font-size:12px;line-height:1.25}.numeros b{font-size:1.5rem}
#demos p:last-child{display:flex;overflow-x:auto;scrollbar-width:none}#demos .bt{white-space:nowrap;flex:none;padding:10px 14px}}
a.tag{color:inherit;text-decoration:none}a.tag:hover{text-decoration:underline}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
"""

def pagina(titulo, desc, corpo, caminho, extra_head='', absoluto=False):
    url = SITE + '/' + caminho
    prefixo = '/' if absoluto else ('../' * caminho.count('/') or './')
    # imagem de pré-visualização própria da aplicação (og/<slug>.png), se existir; senão, a capa do site
    slug = os.path.basename(caminho)[:-5]
    tem_og = caminho.startswith('catalogo/') and caminho != 'catalogo/index.html' and os.path.exists(os.path.join(RAIZ, 'og', slug + '.png'))
    imagem = f'{SITE}/og/{slug}.png' if tem_og else f'{SITE}/capa.png?v=4'
    trilha = [('Início', SITE + '/')]
    if caminho.startswith('catalogo/') and caminho != 'catalogo/': trilha += [('Catálogo', SITE + '/catalogo/'), (titulo.split(' · ')[0].split(':')[0], url)]
    elif caminho not in ('', '404.html'): trilha += [(titulo.split(' · ')[0], url)]
    migalhas = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": n + 1, "name": nome, "item": link} for n, (nome, link) in enumerate(trilha)]}
    extra_head += '<script type="application/ld+json">' + json.dumps(migalhas, ensure_ascii=False) + '</script>'
    return f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<link rel="icon" href="{prefixo}favicon.ico?v=3" sizes="any">
<link rel="icon" type="image/svg+xml" href="{prefixo}icone.svg?v=3">
<link rel="apple-touch-icon" href="{prefixo}icone-180.png?v=3">
<link rel="manifest" href="{prefixo}manifest.webmanifest">
<meta name="theme-color" content="#1d2b53">
<meta property="og:type" content="website"><meta property="og:site_name" content="Gamifica Educação"><meta property="og:locale" content="pt_BR">
<meta property="og:title" content="{e(titulo)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{imagem}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{imagem}">
<link rel="preload" href="/fontes/fredoka-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fontes/nunito-latin.woff2" as="font" type="font/woff2" crossorigin>

<style>{CSS}</style>
{extra_head}
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="in"><a class="marca" href="{prefixo}">Gamifica <span>Educação</span></a>
<nav><a href="{prefixo}comece-aqui.html">Comece aqui</a><a href="{prefixo}catalogo/">Catálogo</a><a href="{prefixo}mural/">Mural</a><a href="{prefixo}como-funciona.html">Como funciona</a><a href="{prefixo}sobre.html">Sobre</a><a class="cta" href="{prefixo}">Entrar · degustação grátis</a></nav></div></header>
<main id="conteudo">
{corpo}
</main>
<footer>Desenvolvido por <i>Prof. Dr. Haroldo Aleixo de Lima Junior</i><br>
<a href="{prefixo}catalogo/">Catálogo</a>·<a href="{prefixo}mural/">Mural Eletrônico</a>·<a href="{prefixo}novidades.html">Novidades</a>·<a href="{prefixo}como-funciona.html">Como funciona</a>·<a href="{prefixo}sobre.html">Sobre</a>·<a href="{prefixo}dicas/">Dicas para professores</a>·<a href="{prefixo}privacidade.html">Privacidade</a>·<a href="{prefixo}termos.html">Termos de uso</a>·<a href="https://wa.me/{ZAP}" target="_blank" rel="noopener">Contato</a></footer>
{COPIAR_JS}
{SHARE_JS}
<script src="{prefixo}site.js" defer></script>
<script src="{prefixo}estat.js" defer></script>
<script>if('serviceWorker' in navigator) navigator.serviceWorker.register('{prefixo}sw.js').catch(function(){{}});</script>
</body>
</html>
"""


# ---------- imagem de compartilhamento (og/<id>.png) para quem ainda não tem ----------
def gerar_og(k, v):
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        return False
    W, H = 1200, 630
    c1, c2 = {'jogo': ((90, 45, 191), (45, 107, 222)), 'simulador': ((0, 183, 148), (8, 132, 226)), 'ferramenta': ((29, 45, 80), (0, 169, 129)), 'livro': ((29, 45, 80), (47, 99, 214))}[tipo(v)]
    im = Image.new('RGB', (W, H)); px = im.load()
    for y in range(H):
        for x in range(0, W, 4):
            f = (x / W + y / H) / 2
            cor = tuple(int(c1[i] + (c2[i] - c1[i]) * f) for i in range(3))
            for dx in range(4): px[x + dx, y] = cor
    d = ImageDraw.Draw(im)
    fonte = lambda t: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', t)
    rot = {'jogo': 'JOGO', 'simulador': 'SIMULADOR', 'ferramenta': 'FERRAMENTA', 'livro': 'LIVRO DIGITAL'}[tipo(v)]
    fr = fonte(28); w = d.textlength(rot, font=fr)
    d.rounded_rectangle((60, 60, 60 + w + 60, 120), radius=18, fill='white'); d.text((90, 72), rot, font=fr, fill=c1)
    tam = 84
    while True:
        ft = fonte(tam); linhas, atual = [], ''
        for pal in v['nome'].split():
            teste = (atual + ' ' + pal).strip()
            if d.textlength(teste, font=ft) <= W - 120: atual = teste
            else: linhas.append(atual); atual = pal
        linhas.append(atual)
        if len(linhas) <= 3 or tam <= 52: break
        tam -= 8
    y = 200
    for ln in linhas[:3]: d.text((60, y), ln, font=ft, fill='white'); y += int(tam * 1.18)
    d.text((60, 560), 'gamificaeducacao.com.br', font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 34), fill='white')
    os.makedirs(os.path.join(RAIZ, 'og'), exist_ok=True)
    im.save(os.path.join(RAIZ, 'og', k + '.png'), optimize=True)
    return True
_novos_og = [k for k in J if not os.path.exists(os.path.join(RAIZ, 'og', k + '.png')) and gerar_og(k, J[k])]
if _novos_og: print('og criadas:', len(_novos_og))
DEMOS_SET = set(json.load(open(os.path.join(RAIZ, 'turma', 'demos.json'), encoding='utf-8')))
def tem_captura(k): return os.path.exists(os.path.join(RAIZ, 'capturas', k + '.webp'))
import unicodedata
def sem_acento(t): return ''.join(c for c in unicodedata.normalize('NFD', str(t).lower()) if unicodedata.category(c) != 'Mn')
def slug(t): return re.sub(r'[^a-z0-9]+', '-', sem_acento(t)).strip('-')
def raiz(w):
    for x, y in (('oes', 'ao'), ('aes', 'ao'), ('ais', 'al'), ('eis', 'el'), ('ns', 'm')):
        if w.endswith(x) and len(w) > 4: return w[:-len(x)] + y
    return w[:-1] if len(w) > 3 and w.endswith('s') else w
def busca_txt(v): return ' '.join(raiz(w) for w in re.findall(r'[a-z0-9]+', sem_acento(' '.join([v.get('nome', ''), v.get('tema', ''), v.get('conteudo', '') or '', v.get('desc', ''), v.get('extra', ''), ' '.join(v.get('bncc', []) or []), NOME_TIPO[tipo(v)]]))))
def cartao(k, v, pref=''):
    selo = '<span class="selo-demo">▶️ Demo grátis</span>' if k in DEMOS_SET else ''
    cap = f'<img class="cap" loading="lazy" src="{pref}../capturas/{e(k)}.webp" alt="Tela de {e(v["nome"])}">' if tem_captura(k) else ''
    return (f'<a class="item" href="{pref}{e(k)}.html" data-tipo="{tipo(v)}" data-nivel="{e("|".join(v.get("nivel", [])))}" data-busca="{e(busca_txt(v))}">{selo}'
            f'<div class="nota" style="background:{COR.get(v.get("cor"), "#ffe27a")}" aria-hidden="true">{cap}{e(v.get("emoji", "🎲"))}</div>'
            f'<div class="c"><span class="tema">{e(v.get("tema", ""))}</span><h3>{e(v["nome"])}</h3><p>{e(v.get("desc", ""))}</p><span class="mais">{"Ver as " + str(len(v["itens"])) + " opções" if v.get("itens") else "Ver detalhes"} →</span></div></a>')

SHARE_JS = """<script>document.addEventListener('click',function(ev){var q=ev.target.closest('[data-copiar-quieto]');if(q){ev.preventDefault();if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(q.getAttribute('data-copiar-quieto')).catch(function(){});return;}var b=ev.target.closest('[data-share]');if(!b)return;ev.preventDefault();var box=b.parentNode,menu=box.querySelector('.share-menu'),ok=box.querySelector('.ok');var dados={title:b.getAttribute('data-titulo'),text:b.getAttribute('data-texto'),url:b.getAttribute('data-share')};if(navigator.share){navigator.share(dados).catch(function(err){if(err&&err.name!=='AbortError'&&menu)menu.hidden=false;});return;}if(menu){menu.hidden=!menu.hidden;if(ok)ok.textContent='';}});</script>"""
COPIAR_JS = """<script>document.addEventListener('click',function(ev){var b=ev.target.closest('[data-copiar]');if(!b)return;var u=b.getAttribute('data-copiar'),ok=(b.closest('.compartilhar')||b.parentNode).querySelector('.ok');function f(){if(ok){ok.textContent='✅ Link copiado!';setTimeout(function(){ok.textContent='';},2500);}}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(f).catch(f);}else{var t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(t);f();}});</script>"""

DEMOS = json.load(open(os.path.join(RAIZ, 'turma', 'demos.json'), encoding='utf-8'))
for _d in DEMOS: assert _d in J and os.path.exists(os.path.join(RAIZ, 'demo', _d + '.html')), 'demo inexistente: ' + _d
ordenados = sorted(J.items(), key=lambda kv: kv[1]['nome'].lower())          # todos os itens (páginas)
visiveis = sorted(VIS.items(), key=lambda kv: kv[1]['nome'].lower())           # cartões do catálogo
os.makedirs(os.path.join(RAIZ, 'catalogo'), exist_ok=True)
numeros = (f'<div class="numeros"><div><b>{TOTAL}</b>aplicações</div><div><b>{cont["jogo"]}</b>jogos</div>'
           f'<div><b>{cont["simulador"]}</b>simuladores</div><div><b>{cont["ferramenta"]}</b>ferramentas</div><div><b>{LIVROS}</b>livros digitais</div></div>')

# ---------- catálogo ----------
filtros = ('<div class="filtros" id="fTipo">' + ''.join(f'<button type="button" data-t="{t}" aria-pressed="{"true" if t == "todos" else "false"}">{n}</button>'
           for t, n in [('todos', 'Todos'), ('jogo', '🎮 Jogos'), ('simulador', '🔬 Simuladores'), ('ferramenta', '🧰 Ferramentas'), ('livro', '📖 Livros')]) + '</div>'
           '<div class="filtros" id="fNivel">' + ''.join(f'<button type="button" data-n="{n}" aria-pressed="{"true" if n == "todos" else "false"}">{"Todos os níveis" if n == "todos" else n}</button>'
           for n in ['todos'] + NIVEIS) + '</div>')
corpo = (f'<div class="card hero"><h1>Catálogo de aplicações</h1><p class="sub">Jogos, simuladores e ferramentas para usar em sala de aula, no projetor ou no celular dos alunos.</p>{numeros}<p style="margin-top:16px"><a class="bt" href="../#degustacao">⏱️ Degustação grátis · 10 min</a><a class="bt sec" href="../comece-aqui.html">🧭 Comece aqui</a><a class="bt sec" href="../novidades.html">🆕 Novidades</a></p></div>'
         '<div class="card" id="demos"><h2>▶️ Demonstrações grátis</h2><p class="sub">Sem cadastro: jogue até 5 minutos por dia em cada um destes jogos. Quer conhecer tudo? A <a href="../#degustacao">degustação grátis</a> libera todas as atividades por 10 minutos.</p><p>' + ''.join(f'<a class="bt" href="../demo/{d}.html">▶️ {e(J[d]["nome"])}</a>' for d in DEMOS) + '</p></div>'
         f'<div class="card"><form class="busca" role="search" onsubmit="return false"><label for="q" class="sr">Buscar atividade</label><input id="q" type="search" placeholder="Buscar: frações, porcentagem, quiz, EF06MA…" autocomplete="off" enterkeyhint="search"><button type="button" id="limpar" hidden>Limpar</button></form>{filtros}<p class="contagem" id="contagem" role="status" aria-live="polite">{TOTAL + LIVROS} atividades</p><div class="grade" id="grade">{"".join(cartao(k, v) for k, v in visiveis)}</div><div class="vazio" id="vazio" hidden><b>🔍</b>Nenhuma atividade encontrada. Tente outra palavra ou limpe os filtros.<p><button type="button" class="bt sec" id="limpar2">Limpar busca e filtros</button></p></div></div>'
         """<script>
(function(){var t='todos',n='todos',q='',inp=document.getElementById('q'),lim=document.getElementById('limpar'),cont=document.getElementById('contagem'),vaz=document.getElementById('vazio'),itens=[].slice.call(document.querySelectorAll('#grade .item'));
function norm(x){return (x||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').trim();}
function raiz(w){var r=[['oes','ao'],['aes','ao'],['ais','al'],['eis','el'],['ns','m']];for(var i=0;i<r.length;i++){if(w.length>4&&w.slice(-r[i][0].length)===r[i][0])return w.slice(0,-r[i][0].length)+r[i][1];}return (w.length>3&&w.slice(-1)==='s')?w.slice(0,-1):w;}
function f(){var termos=norm(q).split(/[^a-z0-9]+/).filter(Boolean).map(raiz),vis=0;itens.forEach(function(a){var ok=(t==='todos'||a.dataset.tipo===t)&&(n==='todos'||a.dataset.nivel.split('|').indexOf(n)>=0)&&termos.every(function(w){return a.dataset.busca.indexOf(w)>=0;});a.hidden=!ok;if(ok)vis++;});
cont.textContent=vis===1?'1 atividade':vis+' atividades';vaz.hidden=vis>0;lim.hidden=!q;}
function marca(g,b){document.querySelectorAll(g+' button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});}
document.querySelectorAll('#fTipo button').forEach(function(b){b.onclick=function(){t=b.dataset.t;marca('#fTipo',b);f();};});
document.querySelectorAll('#fNivel button').forEach(function(b){b.onclick=function(){n=b.dataset.n;marca('#fNivel',b);f();};});
var tm;inp.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){q=inp.value;f();try{history.replaceState(null,'',q?'?q='+encodeURIComponent(q):location.pathname);}catch(e){}},120);});
lim.onclick=function(){inp.value='';q='';f();inp.focus();try{history.replaceState(null,'',location.pathname);}catch(e){}};
document.getElementById('limpar2').onclick=function(){inp.value='';q='';t='todos';n='todos';marca('#fTipo',document.querySelector('#fTipo button'));marca('#fNivel',document.querySelector('#fNivel button'));f();inp.focus();};
var p=new URLSearchParams(location.search).get('q');if(p){inp.value=p;q=p;}f();})();
</script>
<div class="card" id="depCat" hidden><h2>O que dizem os professores</h2><div id="listaDepCat"></div></div>
<script>
window.addEventListener('DOMContentLoaded',function(){GamificaDep.mostrar('listaDepCat','depCat',6,'../depoimentos.json');});
</script>""")
open(os.path.join(RAIZ, 'catalogo', 'index.html'), 'w').write(pagina(f'Catálogo: {TOTAL} jogos, simuladores e ferramentas educacionais · Gamifica Educação',
    f'{TOTAL} aplicações educacionais: {cont["jogo"]} jogos, {cont["simulador"]} simuladores {cont["ferramenta"]} ferramentas para o professor e {LIVROS} livros digitais, do Fundamental ao Superior.', corpo, 'catalogo/'))

USO = {'jogo': ['Jogue no projetor com a turma toda ou deixe cada aluno jogar no celular.', 'Em “Atribuir tarefas”, gere um link: os alunos jogam sem login e a nota chega para você em “Atividades desenvolvidas”.'],
       'simulador': ['Projete e explore com a turma: mude os valores e peça que os alunos façam previsões antes de ver o resultado.', 'Use como laboratório em duplas, no computador ou no celular.'],
       'ferramenta': ['Ferramenta para o dia a dia do professor: abra no computador da sala ou no celular.', 'Funciona direto no navegador, sem instalar nada.'],
       'livro': ['Leia na tela do computador, do tablet ou do celular, com zoom e tela cheia.', 'Use os exemplos resolvidos e os exercícios para preparar a aula. Leitura exclusiva para assinantes.']}
for k, v in ordenados:
    t = tipo(v)
    rel = [kv for kv in ordenados if kv[0] != k and (kv[1].get('conteudo') == v.get('conteudo') or kv[1].get('tema') == v.get('tema')) and tipo(kv[1]) == t][:4]
    if len(rel) < 4: rel += [kv for kv in ordenados if kv[0] != k and tipo(kv[1]) == t and kv not in rel][:4 - len(rel)]
    niveis = ''.join(f'<a class="tag" href="etapa/{slug(n)}.html">{e(n)}</a>' for n in v.get('nivel', []))
    nivs = v.get('nivel', [])
    nivel_txt = (' e '.join(nivs) if len(nivs) <= 2 else ', '.join(nivs[:-1]) + ' e ' + nivs[-1]) or 'todos os níveis'
    tipo_min = {'jogo': 'jogo educativo', 'simulador': 'simulador educativo', 'ferramenta': 'ferramenta para professores', 'livro': 'livro digital'}[t]
    art, indic = {'jogo': ('um', 'indicado'), 'simulador': ('um', 'indicado'), 'ferramenta': ('uma', 'indicada'), 'livro': ('um', 'indicado')}[t]
    tema_ok = v.get('tema') and 'ferramenta' not in v['tema'].lower()
    base_t = f'{v["nome"]}: {tipo_min}' + ((f' de {v["tema"]}' if t not in ('ferramenta', 'livro') else f' · {v["tema"]}') if tema_ok else '')
    titulo_pag = base_t + ' · Gamifica Educação' if len(base_t) <= 48 else base_t
    cauda = f' {tipo_min.capitalize()} {indic} para {nivel_txt}. Funciona no celular, tablet e computador.'
    desc_pag = (v.get('desc', '') + cauda) if len(v.get('desc', '') + cauda) <= 300 else v.get('desc', '')[:300]
    tema_txt = ((f' de {e(v["tema"])}' if t not in ('ferramenta', 'livro') else f' ({e(v["tema"])})') if tema_ok else '')
    url_pag = f'{SITE}/catalogo/{k}.html'
    zap_txt = urllib.parse.quote(f'{v["nome"]}: {v.get("desc", "")[:110]} {url_pag}')
    share_txt = f'{v["nome"]}: {v.get("desc", "")[:110]}'
    q_txt, q_url = urllib.parse.quote(share_txt), urllib.parse.quote(url_pag)
    q_both = urllib.parse.quote(f'{share_txt} {url_pag}')
    menu_links = (f'<a target="_blank" rel="noopener" href="https://wa.me/?text={q_both}">📲 WhatsApp</a>'
                  f'<a target="_blank" rel="noopener" href="https://t.me/share/url?url={q_url}&text={q_txt}">✈️ Telegram</a>'
                  f'<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u={q_url}">📘 Facebook</a>'
                  f'<a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text={q_txt}&url={q_url}">🐦 X</a>'
                  f'<a href="mailto:?subject={urllib.parse.quote(v["nome"])}&body={q_both}">✉️ E-mail</a>'
                  f'<button type="button" data-copiar-quieto="{url_pag}">📋 Copiar link</button>')
    compartilhar = (f'<div class="compartilhar"><button type="button" class="bt" data-share="{html.escape(url_pag)}" '
                    f'data-titulo="{html.escape(v["nome"])}" data-texto="{html.escape(share_txt)}">📤 Compartilhar</button>'
                    f'<span class="ok" role="status" aria-live="polite"></span>'
                    f'<div class="share-menu" hidden>{menu_links}</div></div>')
    ld = {"@context": "https://schema.org", "@type": "LearningResource", "name": v['nome'], "description": v.get('desc', ''), "inLanguage": "pt-BR",
          "learningResourceType": NOME_TIPO[t], "educationalLevel": v.get('nivel', []), "url": f"{SITE}/catalogo/{k}.html",
          "provider": {"@type": "Person", "name": "Prof. Dr. Haroldo Aleixo de Lima Junior"}}
    if v.get('tema'): ld["about"] = v['tema']
    if v.get('bncc'): ld["educationalAlignment"] = [{"@type": "AlignmentObject", "alignmentType": "teaches", "educationalFramework": "BNCC", "targetName": c} for c in v['bncc']]
    grp = EM_GRUPO.get(k)
    corpo = (f'<p><a href="./">← Voltar ao catálogo</a>{(" · Faz parte de <a href=" + chr(34) + grp + ".html" + chr(34) + ">" + e(GRUPOS[grp]["nome"]) + "</a>") if grp else ""}</p><div class="card"><div class="cab-app"><div class="nota" style="background:{COR.get(v.get("cor"), "#ffe27a")}">{e(v.get("emoji", "🎲"))}</div>'
             f'<div><div class="tags"><span class="tag">{ICONE_TIPO[t]} {NOME_TIPO[t]}</span>{"<span class=tag>" + e(v["tema"]) + "</span>" if v.get("tema") else ""}</div><h1>{e(v["nome"])}</h1><p>{e(v.get("desc", ""))}</p>'
             f'<div class="tags">{niveis}</div>'
             + (f'<p style="margin:8px 0 0;font-size:15px"><b>Habilidades da BNCC:</b> {", ".join(e(c) for c in v["bncc"])}</p>' if v.get('bncc') else '') +
             '</div></div></div>'
             f'<div class="card"><h2>Para quem é</h2><p><b>{e(v["nome"])}</b> é {art} {tipo_min}{tema_txt} {indic} para <b>{e(nivel_txt)}</b>. Funciona no celular, no tablet e no computador, direto no navegador, sem instalar nada.</p></div>'
             f'<div class="card"><h2>Como usar em aula</h2><ul>{"".join("<li>" + x + "</li>" for x in USO[t])}</ul>'
             + (f'<figure class="captura"><img loading="lazy" src="../capturas/{e(k)}.webp" alt="Tela de {e(v["nome"])}" width="640" height="400"><figcaption>Veja por dentro: tela real da atividade.</figcaption></figure>' if tem_captura(k) else '') +
             f'<p>{(f"<a class=\"bt\" href=\"../demo/{k}.html\">▶️ Jogar demonstração grátis (5 min)</a>") if k in DEMOS_SET else ""}<a class="bt" href="{('..' + v['link']) if v.get('link') else '../'}">🚀 {'Abrir' if v.get('link') else 'Abrir no portal'}</a><a class="bt sec" href="../#degustacao">⏱️ Fazer a degustação grátis</a></p>{compartilhar}'
             f'<p class="sub" style="font-size:15px">O acesso completo é pelo Plano Pró. Alunos não precisam de login: usam o link que o professor envia.</p></div>'
             f'<div class="card"><h2>Veja também</h2><div class="grade">{"".join(cartao(a, b) for a, b in rel)}</div>'
             + (f'<p style="margin-top:14px"><a class="bt sec" href="conteudo/{slug(v["conteudo"])}.html">Ver todas as atividades de {e(v["conteudo"])} →</a></p>' if v.get('conteudo') else '') + '</div>')
    open(os.path.join(RAIZ, 'catalogo', k + '.html'), 'w').write(pagina(titulo_pag, desc_pag, corpo, f'catalogo/{k}.html',
        '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>'))

# ---------- como funciona ----------
FAQ = [
    ('O que é o Gamifica Educação?', f'Um portal com {TOTAL} aplicações educacionais (jogos, simuladores e ferramentas para o professor) e {LIVROS} livros digitais. Tudo funciona direto no navegador, no computador, no tablet ou no celular, sem instalar nada.'),
    ('Para quais séries serve?', 'Há aplicações para o Fundamental 1, o Fundamental 2, o Ensino Médio e o Superior. No portal, use o filtro “Nível” para ver as recomendadas para cada etapa.'),
    ('Só tem Matemática?', 'A maior parte das aplicações é de Matemática, mas muitas servem para qualquer disciplina: Gamifica Live (Quiz ao vivo), Enquete e Nuvem de Palavras, Bingo, Caça-palavras, Sorteador, Cronômetro, Mapa da sala, Leitor de gabaritos e os jogos com editor (como o “Crie o seu” do Ligar e Classificar).'),
    ('Como funciona a degustação grátis?', 'Na tela de entrada, toque em “Degustação grátis”: você navega pelo portal por alguns minutos para conhecer as aplicações. Na degustação não é possível atribuir tarefas e nada fica salvo.'),
    ('Quanto custa o Plano Pró?', 'Plano Mensal: R$ 14,90 por mês. Plano Anual: R$ 9,99 por mês (R$ 119,88 à vista por 12 meses). Pague por Pix ou cartão pelo Mercado Pago, sem renovação automática. O login e a senha aparecem na tela assim que o pagamento é aprovado.'),
    ('Posso usar em mais de um aparelho?', 'O login funciona em um aparelho por vez. Se você entrar em outro aparelho, o anterior é desconectado.'),
    ('Os alunos precisam de login ou de cadastro?', 'Não. Em “Atribuir tarefas” você gera um link (ou QR code). O aluno abre, digita o nome e a turma, joga, e a nota chega para você em “Atividades desenvolvidas”, com planilha e relatório em Word.'),
    ('Como funcionam o Gamifica Live (Quiz ao vivo) e a Enquete?', 'Você projeta a tela e os alunos entram pelo celular com um código: gamificaeducacao.com.br/vivo (quiz) ou gamificaeducacao.com.br/enquete (enquete e nuvem de palavras). As respostas aparecem no projetor na hora.'),
    ('Funciona no celular?', 'Sim. As aplicações se adaptam à tela do celular e do tablet. Você também pode instalar o site como aplicativo: no celular, abra o menu do navegador e toque em “Adicionar à tela inicial”.'),
    ('Posso imprimir atividades?', 'Sim. Várias ferramentas geram material para imprimir ou salvar em PDF: fichas de tabuada e cálculo mental, planificação de sólidos para montar, desenhos no plano cartesiano, provas, caça-palavras, sudoku e bingo.'),
]
ld_faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
corpo = (f'<div class="card hero"><h1>Como funciona</h1><p class="sub">Aprender de um jeito lúdico, com jogos, simuladores e ferramentas prontos para a sala de aula.</p>{numeros}'
         f'<p style="margin-top:18px"><a class="bt" href="./#degustacao">⏱️ Fazer a degustação grátis</a><a class="bt sec" href="catalogo/">Ver o catálogo</a></p></div>'
         '<div class="card"><h2>Em 4 passos</h2><div class="passos">'
         '<div><b>Entre no portal</b><br>Faça a degustação grátis ou entre com o seu login do Plano Pró.</div>'
         '<div><b>Escolha a aplicação</b><br>Filtre por nível (Fundamental 1 ao Superior) e por conteúdo, ou busque pelo nome. Guarde as preferidas na ⭐.</div>'
         '<div><b>Use em aula</b><br>Projete para a turma, deixe os alunos jogarem no celular ou imprima as fichas.</div>'
         '<div><b>Acompanhe as notas</b><br>Atribua tarefas por link ou QR code e veja as notas em “Atividades desenvolvidas”, com planilha e relatório.</div>'
         '</div></div>'
         '<div class="card"><h2>Perguntas frequentes</h2>' + ''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in FAQ) + '</div>'
         '<div class="card" id="depoimentos"><h2>Depoimentos de professores</h2><div id="listaDep"></div>'
         '<p>Usou o Gamifica Educação com a sua turma? <b>Conte como foi!</b> Seu depoimento aparece aqui depois de aprovado.</p>'
         '<form class="form" id="fDep" novalidate><label for="dnome">Seu nome</label><input id="dnome" name="nome" type="text" maxlength="80" required autocomplete="name">'
         '<label for="dfun">Sua função (opcional)</label><input id="dfun" name="funcao" type="text" maxlength="80" placeholder="Ex.: Professora de Matemática, Ensino Médio">'
         '<label for="dtxt">Seu depoimento (até 500 letras, sem links)</label><textarea id="dtxt" name="texto" maxlength="500" required></textarea>'
         '<div class="hp" aria-hidden="true"><label>Não preencha<input name="site" type="text" tabindex="-1" autocomplete="off"></label></div>'
         '<label class="check"><input type="checkbox" name="ok" required> <span>Autorizo publicar meu nome, minha função e este texto no site. Posso pedir a remoção quando quiser.</span></label>'
         '<button class="bt" type="submit">💬 Enviar meu depoimento</button><p class="status" role="status" aria-live="polite"></p></form></div>'
         """<script>
window.addEventListener('DOMContentLoaded',function(){GamificaDep.mostrar('listaDep',null,12,'depoimentos.json');GamificaForms.depoimento('fDep');});
</script>""")
open(os.path.join(RAIZ, 'como-funciona.html'), 'w').write(pagina('Como funciona · Gamifica Educação', 'Como usar o Gamifica Educação: degustação grátis, Plano Pró, tarefas por link sem login para os alunos, notas e perguntas frequentes.', corpo, 'como-funciona.html',
    '<script type="application/ld+json">' + json.dumps(ld_faq, ensure_ascii=False) + '</script>'))
# ---------- sobre ----------
NOME_PROF = 'Prof. Dr. Haroldo Aleixo de Lima Junior'
ld_sobre = {"@context": "https://schema.org", "@type": "Person", "name": "Haroldo Aleixo de Lima Junior", "honorificPrefix": "Prof. Dr.",
            "jobTitle": "Professor de Matemática", "image": SITE + "/sobre-foto.jpg", "url": SITE + "/sobre.html"}
corpo = ('<div class="card"><div class="sobre"><img src="sobre-foto.jpg" alt="Foto do ' + NOME_PROF + '" width="640" height="640">'
         '<div><h1>Quem faz o Gamifica Educação</h1><p class="cargo">' + NOME_PROF + ' · Professor de Matemática</p>'
         '<p>Olá! Sou professor de Matemática e dou aula no Ensino Médio e no Ensino Superior. Tudo o que está neste site foi feito por quem está em sala de aula.</p>'
         '<p>Meus materiais são pensados, principalmente, para alunos que têm dificuldade. Por isso, cada atividade começa pelo básico, usa linguagem simples e explica o erro na hora.</p></div></div></div>'
         '<div class="card"><h2>🎯 De professor para professor</h2>'
         '<p>O Gamifica Educação existe para a turma aprender de forma lúdica e para o professor ganhar tempo: os alunos jogam por um link e as notas chegam prontas, sem corrigir nada à mão.</p>'
         f'<p>Hoje são <b>{TOTAL} jogos, simuladores e ferramentas</b>, do Fundamental 1 ao Superior, e o catálogo cresce sempre.</p></div>'
         '<div class="card"><h2>🧭 Como cada atividade é feita</h2><ul>'
         '<li><b>Do básico ao avançado:</b> a dificuldade sobe aos poucos.</li>'
         '<li><b>Resposta na hora:</b> o aluno sabe se acertou e entende onde errou.</li>'
         '<li><b>Funciona no celular:</b> não precisa instalar nada nem criar conta de aluno.</li>'
         '<li><b>Ligada ao currículo:</b> as habilidades da BNCC aparecem em cada atividade.</li></ul></div>'
         '<div class="card"><h2>💬 Fale comigo</h2><p>Dúvidas, sugestões de novos jogos ou pedidos para a sua escola: é só chamar.</p>'
         f'<p><a class="bt" href="https://wa.me/{ZAP}" target="_blank" rel="noopener">💬 Conversar pelo WhatsApp</a>'
         '<a class="bt sec" href="./#degustacao">⏱️ Experimentar grátis · 10 min</a><a class="bt sec" href="catalogo/">📚 Ver o catálogo</a></p></div>')
open(os.path.join(RAIZ, 'sobre.html'), 'w').write(pagina('Sobre · Gamifica Educação', 'Conheça quem faz o Gamifica Educação: ' + NOME_PROF + ', professor de Matemática. Jogos, simuladores e ferramentas de professor para professor.', corpo, 'sobre.html',
    '<script type="application/ld+json">' + json.dumps(ld_sobre, ensure_ascii=False) + '</script>'))
if not os.path.exists(os.path.join(RAIZ, 'depoimentos.json')):
    open(os.path.join(RAIZ, 'depoimentos.json'), 'w').write('[]\n')

# ---------- novidades e feed ----------
NOVI = json.load(open(os.path.join(RAIZ, 'turma', 'novidades.json'), encoding='utf-8'))
def dt(d): a, m, dd = d.split('-'); return f'{dd}/{m}/{a}'
def link_novi(n):
    jogo = n.get('jogo') or n.get('id')
    if jogo: return f'./?jogo={jogo}'   # abre o jogo direto no site (pede o login, se precisar)
    return n.get('link', 'catalogo/')
itens = ''.join(f'<article><time datetime="{e(n["data"] + ("T" + n["hora"] if n.get("hora") else ""))}">{dt(n["data"])}{(" às " + e(n["hora"])) if n.get("hora") else ""}</time><h3>{e(n["titulo"])}</h3><p>{e(n["texto"])}</p>'
                f'<p><a class="bt" href="{e(link_novi(n))}">Ver</a></p></article>' for n in NOVI)
zap_novi = urllib.parse.quote('Olá! Quero receber o aviso quando sair jogo novo no Gamifica Educação.')
corpo = (f'<div class="card hero"><h1>Novidades</h1><p class="sub">Jogos, simuladores e ferramentas que chegaram ao Gamifica Educação.</p></div>'
         f'<div class="card"><div class="novi">{itens}</div></div>'
         '<div class="card" id="avisos"><h2>📧 Receba um aviso por e-mail</h2><p>Quando sair jogo ou ferramenta nova, você recebe um e-mail curto com o link. Sem propaganda e sem repassar seu e-mail a ninguém.</p>'
         '<form class="form" id="fAvisos" novalidate><label for="aemail">Seu e-mail</label><input id="aemail" name="email" type="email" maxlength="120" required autocomplete="email">'
         '<div class="hp" aria-hidden="true"><label>Não preencha<input name="site" type="text" tabindex="-1" autocomplete="off"></label></div>'
         '<label class="check"><input type="checkbox" name="ok" required> <span>Concordo em receber avisos de novidades neste e-mail e posso cancelar quando quiser. Veja a <a href="privacidade.html">Política de Privacidade</a>.</span></label>'
         '<button class="bt" type="submit">📧 Quero receber os avisos</button><p class="status" role="status" aria-live="polite"></p></form>'
         f'<p>Prefere pelo WhatsApp? <a target="_blank" rel="noopener" href="https://wa.me/{ZAP}?text={zap_novi}">Peça aqui</a>. Também há o <a href="feed.xml">feed RSS</a>.</p></div>'
         '<div class="card" id="cancelar"><h2>Cancelar os avisos</h2><form class="form" id="fCancelar" novalidate><label for="cemail">E-mail cadastrado</label><input id="cemail" name="email" type="email" maxlength="120" required>'
         '<div class="hp" aria-hidden="true"><label>Não preencha<input name="site" type="text" tabindex="-1" autocomplete="off"></label></div>'
         '<button class="bt sec" type="submit">Cancelar meu cadastro</button><p class="status" role="status" aria-live="polite"></p></form></div>'
         '<script>window.addEventListener("DOMContentLoaded",function(){GamificaForms.avisos("fAvisos");GamificaForms.cancelar("fCancelar");});</script>')
open(os.path.join(RAIZ, 'novidades.html'), 'w').write(pagina('Novidades · Gamifica Educação', 'Últimos jogos, simuladores e ferramentas que chegaram ao Gamifica Educação.', corpo, 'novidades.html',
    f'<link rel="alternate" type="application/rss+xml" title="Novidades do Gamifica Educação" href="{SITE}/feed.xml">'))
def rfc(d): return datetime.datetime.strptime(d, '%Y-%m-%d').strftime('%a, %d %b %Y 12:00:00 -0300')
feed = ('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Novidades · Gamifica Educação</title>'
        f'<link>{SITE}/novidades.html</link><description>Jogos, simuladores e ferramentas novas do Gamifica Educação.</description><language>pt-BR</language>\n'
        + ''.join(f'<item><title>{e(n["titulo"])}</title><link>{SITE}/{link_novi(n)}</link><guid isPermaLink="true">{SITE}/{link_novi(n)}</guid><pubDate>{rfc(n["data"])}</pubDate><description>{e(n["texto"])}</description></item>\n' for n in NOVI)
        + '</channel></rss>\n')
open(os.path.join(RAIZ, 'feed.xml'), 'w').write(feed)

# ---------- página 404 (o GitHub Pages usa este arquivo para endereços que não existem) ----------
corpo = ('<div class="card hero" style="text-align:center"><div style="font-size:64px" aria-hidden="true">🧭</div><h1>Ops! Não achamos esta página</h1>'
         '<p class="sub">O endereço pode estar errado ou a página mudou de lugar. Vamos voltar para um lugar conhecido?</p>'
         '<p><a class="bt" href="/">🏠 Voltar ao início</a><a class="bt sec" href="/catalogo/">📚 Ver o catálogo</a><a class="bt sec" href="/mural/">📌 Mural Eletrônico</a></p></div>')
open(os.path.join(RAIZ, '404.html'), 'w').write(pagina('Página não encontrada · Gamifica Educação', 'A página procurada não foi encontrada. Volte ao início ou veja o catálogo de jogos, simuladores e ferramentas.', corpo, '404.html',
    # link curto de tarefa (gamificaeducacao.com.br/CODIGO) → página do aluno; NÃO remover
    '<script>(function(){var m=location.pathname.match(/^\\/([A-Za-z0-9]{4,12})\\/?$/);if(m)location.replace(\'/turma/jogar.html?a=\'+m[1].toUpperCase()+location.hash);})();</script>'
    '<meta name="robots" content="noindex"><meta name="estat" content="off">', absoluto=True))

# ---------- privacidade e termos ----------
ATUAL = '8 de novembro de 2026'
priv = f"""<div class="card legal"><h1>Política de Privacidade</h1><p class="sub">Última atualização: {ATUAL}</p>
<p>Esta política explica quais dados o <b>Gamifica Educação</b> (gamificaeducacao.com.br) usa, para quê e como você pode exercer seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).</p>
<h2>1. Quem é o responsável</h2><p>O site é mantido pelo Prof. Dr. Haroldo Aleixo de Lima Junior. Contato: <a href="https://wa.me/{ZAP}" target="_blank" rel="noopener">WhatsApp</a>.</p>
<h2>2. Dados dos professores (assinantes)</h2><ul>
<li><b>Cadastro:</b> nome, e-mail e login. A senha é guardada de forma criptografada pelo serviço de autenticação e não pode ser lida por ninguém.</li>
<li><b>Sessão:</b> registro do aparelho em uso, para permitir um aparelho por vez e proteger a conta.</li>
<li><b>Pagamento:</b> feito pelo Mercado Pago. O site não recebe nem guarda dados de cartão; recebe apenas a confirmação do pagamento e o período contratado.</li>
<li><b>Atividades:</b> as tarefas que o professor cria (nome, jogo e turma).</li></ul>
<h2>3. Dados dos alunos</h2><ul>
<li>Ao abrir uma tarefa enviada pelo professor, o aluno digita <b>nome e turma</b>. Junto com o resultado (acertos, nota, pontos, tempo e quantas vezes saiu da tela da atividade), esses dados ficam disponíveis <b>apenas para o professor que criou a tarefa</b>.</li>
<li>Os alunos <b>não criam conta</b> e não informam e-mail, telefone ou documentos.</li>
<li>No Gamifica Live (Quiz ao vivo) e na Enquete, as respostas passam pelo canal em tempo real e não são gravadas no servidor do site. Os alunos entram só com um apelido, sem nome completo nem e-mail. Os relatórios do Gamifica Live ficam salvos apenas no computador do professor. A enquete é anônima.</li>
<li>Recomendamos que o professor oriente os alunos a usar apenas o primeiro nome e a turma.</li></ul>
<h2>4. Dados guardados no seu aparelho</h2><p>Para conveniência, o navegador guarda no próprio aparelho informações como favoritos, aplicações usadas recentemente, recordes dos jogos, preferências e o andamento de uma tarefa. Esses dados não são enviados ao servidor e podem ser apagados limpando os dados do navegador.</p>
<h2>5. Estatísticas de visitas (anônimas)</h2><p>Para saber quais páginas são mais úteis, registramos de forma anônima: a página aberta, o site de origem (por exemplo, o Google), o tipo de aparelho (celular, tablet ou computador) e a data. <b>Não usamos cookies, não guardamos o endereço IP e não identificamos pessoas.</b> O sinal “Não rastrear” do navegador é respeitado.</p>\n<h2>6. Avisos de novidades e depoimentos (opcionais)</h2><p><b>Avisos:</b> se você se cadastrar na página de <a href="novidades.html">Novidades</a>, guardamos seu e-mail só para avisar quando sair novidade. Você cancela quando quiser na mesma página. <b>Depoimentos:</b> se você enviar um, guardamos o nome, a função e o texto que escrever, e só publicamos depois de aprovar. Para remover, fale conosco pelo WhatsApp.</p>\n<h2>7. Para que usamos os dados</h2><ul><li>Dar acesso ao portal e às aplicações contratadas;</li><li>Mostrar ao professor as notas das tarefas que ele criou;</li><li>Confirmar pagamentos e o período de acesso;</li><li>Atender pedidos de suporte;</li><li>Entender quais páginas são mais usadas, para melhorar o site.</li></ul>
<p>Não vendemos dados, não exibimos anúncios e não usamos os dados para publicidade.</p>
<h2>8. Onde os dados ficam</h2><p>O site é hospedado no GitHub Pages. O banco de dados e a autenticação usam o Supabase, e os pagamentos, o Mercado Pago. Esses serviços seguem padrões de segurança próprios e podem armazenar dados fora do Brasil.</p>
<h2>9. Por quanto tempo</h2><p>Os dados da conta ficam guardados enquanto a conta existir. O professor pode excluir a qualquer momento as tarefas e as notas que criou. Para excluir a conta e os dados ligados a ela, entre em contato.</p>
<h2>10. Seus direitos</h2><p>Você pode pedir a confirmação, o acesso, a correção ou a exclusão dos seus dados, e tirar dúvidas sobre esta política, pelo <a href="https://wa.me/{ZAP}" target="_blank" rel="noopener">WhatsApp</a>. Pedidos sobre dados de alunos podem ser feitos pelo responsável ou pelo professor da turma.</p>
<h2>11. Mudanças</h2><p>Esta política pode ser atualizada. A data da última atualização aparece no início da página.</p></div>"""
open(os.path.join(RAIZ, 'privacidade.html'), 'w').write(pagina('Política de Privacidade · Gamifica Educação', 'Quais dados o Gamifica Educação usa, para quê e como exercer seus direitos pela LGPD.', priv, 'privacidade.html'))
termos = f"""<div class="card legal"><h1>Termos de Uso</h1><p class="sub">Última atualização: {ATUAL}</p>
<p>Ao usar o <b>Gamifica Educação</b> (gamificaeducacao.com.br), você concorda com estes termos.</p>
<h2>1. O serviço</h2><p>O portal oferece jogos, simuladores e ferramentas educacionais que funcionam no navegador. O conteúdo pode ser ampliado, alterado ou reorganizado para melhorar o serviço.</p>
<h2>2. Degustação grátis</h2><p>A degustação permite conhecer o portal por tempo limitado, sem atribuir tarefas e sem salvar dados. Há um limite de degustações por e-mail.</p>
<h2>3. Plano Pró</h2><ul><li>O acesso é contratado pelo plano Mensal (1 mês, R$ 14,90) ou Anual (12 meses, R$ 119,88) e pago por Pix ou cartão pelo Mercado Pago.</li>
<li>O login é <b>pessoal e intransferível</b> e funciona em um aparelho por vez. Entrar em outro aparelho desconecta o anterior.</li>
<li>Ao fim do período contratado, o acesso é encerrado até a renovação. As tarefas e as notas já criadas continuam guardadas.</li>
<li><b>Direito de arrependimento:</b> como a compra é feita pela internet, você pode desistir em até 7 dias após a contratação e receber o valor pago de volta, conforme o art. 49 do Código de Defesa do Consumidor. Basta pedir pelo contato abaixo.</li></ul>
<h2>4. Uso adequado</h2><ul><li>Use o portal para fins educacionais.</li><li>Não compartilhe seu login, não tente burlar o limite de aparelhos nem copiar, revender ou redistribuir as aplicações.</li>
<li>O professor é responsável pelas tarefas que cria e por orientar os alunos sobre os dados que digitam (recomendamos apenas o primeiro nome e a turma).</li>
<li>No Gamifica Live (Quiz ao vivo) e na Enquete, o professor é responsável por moderar as respostas exibidas; o site oferece filtro automático e a opção de esconder respostas.</li></ul>
<h2>5. Propriedade intelectual</h2><p>As aplicações, os textos e o visual do portal pertencem ao autor, Prof. Dr. Haroldo Aleixo de Lima Junior. O material impresso gerado pelas ferramentas (fichas, planificações, provas) pode ser usado livremente pelo professor com seus alunos.</p>
<h2>6. Disponibilidade</h2><p>Trabalhamos para manter o portal sempre no ar, mas podem ocorrer interrupções por manutenção, falhas de internet ou dos serviços de hospedagem. Algumas aplicações ao vivo dependem da conexão de todos os aparelhos.</p>
<h2>7. Privacidade</h2><p>O uso de dados segue a nossa <a href="privacidade.html">Política de Privacidade</a>.</p>
<h2>8. Contato</h2><p>Dúvidas, suporte, cancelamento ou reembolso: <a href="https://wa.me/{ZAP}" target="_blank" rel="noopener">WhatsApp</a>.</p></div>"""
open(os.path.join(RAIZ, 'termos.html'), 'w').write(pagina('Termos de Uso · Gamifica Educação', 'Termos de uso do Gamifica Educação: degustação, Plano Pró, uso adequado e direito de arrependimento.', termos, 'termos.html'))


# ---------- páginas por conteúdo e por etapa (portas de entrada no Google) ----------
INTRO_CONT = {
 'Números e operações': 'Jogos e atividades para treinar as quatro operações, frações, decimais, potências e raízes de um jeito leve, com desafios curtos e correção na hora.',
 'Geometria plana': 'Atividades para explorar figuras, ângulos, áreas, perímetros e teoremas como Pitágoras e Tales, vendo a geometria se mexer na tela.',
 'Geometria espacial': 'Simuladores e jogos para enxergar sólidos geométricos, planificações, volumes e áreas de superfície em 3D.',
 'Geometria analítica': 'Atividades para trabalhar plano cartesiano, distância entre pontos e equações da reta com visualização imediata.',
 'Educação Financeira': 'Jogos e simuladores para aprender a planejar o orçamento, poupar, investir, entender juros e evitar dívidas, com situações do dia a dia.',
 'Proporção e porcentagem': 'Jogos para dominar razão, proporção, regra de três e porcentagem com problemas de compras, descontos e aumentos.',
 'Estatística e probabilidade': 'Atividades para ler gráficos e tabelas, calcular média, moda e mediana e entender chances e probabilidades.',
 'Funções e trigonometria': 'Simuladores para ver o gráfico das funções mudar ao vivo e entender seno, cosseno e o ciclo trigonométrico.',
 'Álgebra': 'Jogos para resolver equações, entender incógnitas e expressões algébricas passo a passo, do básico ao avançado.',
 'Cálculo': 'Simuladores e atividades de limites, derivadas e integrais para o Ensino Superior, com foco na interpretação gráfica.',
 'Grandezas e medidas': 'Atividades para converter unidades e trabalhar comprimento, massa, capacidade, tempo e medidas do cotidiano.',
 'Desafios': 'Desafios de raciocínio lógico e quebra-cabeças matemáticos para aquecer a turma e estimular o pensamento estratégico.',
 'Jogos de tabuleiro': 'Versões digitais de jogos de tabuleiro clássicos que desenvolvem estratégia, cálculo mental e raciocínio lógico.',
 'Formação docente e concursos': 'Games de estudo para professores: preparação para concursos, provas e formação pedagógica com questões comentadas.',
 'Avaliação e notas': 'Ferramentas para o professor corrigir, calcular médias e organizar notas com rapidez.',
 'Organização da sala': 'Ferramentas para organizar a turma: mapa da sala, cronômetro e recursos para a rotina da aula.',
 'Gerar materiais': 'Ferramentas que geram fichas, listas e materiais impressos prontos para usar com os alunos.',
 'Livros digitais': 'Livros completos do Prof. Haroldo para ler direto no site, com explicações simples, exemplos resolvidos, exercícios em níveis e respostas comentadas. Leitura exclusiva para assinantes.',
 'Sorteios e dinâmicas': 'Sorteadores, roletas e dinâmicas para escolher alunos, formar grupos e animar a aula.',
 'Ao vivo com a turma': 'Quizzes, enquetes e nuvens de palavras ao vivo: os alunos respondem pelo celular e o resultado aparece no projetor.',
 'Saúde e bem-estar': 'Ferramentas e atividades sobre saúde, hábitos e bem-estar, com cálculos aplicados ao dia a dia.',
 'Biologia celular': 'Atividades interativas para explorar a célula e suas estruturas.',
 'Corpo humano': 'Atividades interativas para conhecer os sistemas do corpo humano.',
 'História': 'Jogos e atividades para revisar fatos, períodos e personagens da História de forma divertida.',
 'Educação e Tecnologia': 'Recursos sobre o uso da tecnologia e da inteligência artificial na educação.',
 'Inclusão': 'Recursos pensados para a inclusão e para alunos com necessidades educacionais específicas.',
 'Química': 'Jogos para entender átomos, moléculas e reações, vendo as quantidades mudarem na tela.',
 'Língua Portuguesa': 'Jogos de ortografia, crase, concordância e escrita, com truques simples para decidir na hora de escrever.',
 'Língua Inglesa': 'Atividades para ouvir, reconhecer e montar frases em inglês sobre situações do dia a dia.',
 'Geografia': 'Jogos com mapas para conhecer regiões, estados e capitais do Brasil.',
 'Astronomia': 'Simuladores para explorar o Sistema Solar, as estrelas e os movimentos dos astros.',
 'Física': 'Simuladores de Física para visualizar fenômenos e testar hipóteses mudando os valores.'}
INTRO_NIVEL = {
 'Fundamental 1': 'Jogos e atividades para os anos iniciais (1º ao 5º ano): contagem, operações, frações simples e raciocínio lógico, com visual colorido e regras fáceis.',
 'Fundamental 2': 'Jogos, simuladores e ferramentas para os anos finais (6º ao 9º ano), alinhados à BNCC: frações, porcentagem, equações, geometria e muito mais.',
 'Ensino Médio': 'Atividades para o Ensino Médio alinhadas à BNCC e ao Currículo Paulista: funções, trigonometria, geometria, estatística e Educação Financeira.',
 'Superior': 'Simuladores e atividades para o Ensino Superior: Cálculo, modelagem e Matemática aplicada, pensados também para quem tem dificuldade na base.'}
def hub(caminho, h1, intro, itens, desc, links_extra=''):
    ld = {"@context": "https://schema.org", "@type": "ItemList", "name": h1, "numberOfItems": len(itens),
          "itemListElement": [{"@type": "ListItem", "position": n + 1, "url": f"{SITE}/catalogo/{k}.html", "name": v['nome']} for n, (k, v) in enumerate(itens)]}
    ct = {t: sum(1 for _, v in itens if tipo(v) == t) for t in NOME_TIPO}
    partes = [f'{ct[t]} {NOME_TIPO[t].split()[0].lower()}{"s" if ct[t] != 1 else ""}'.replace('simuladors', 'simuladores') for t in NOME_TIPO if ct[t]]
    corpo = (f'<p><a href="../">← Catálogo completo</a></p><div class="card hero"><h1>{e(h1)}</h1><p class="sub">{e(intro)}</p>'
             f'<p class="sub" style="font-size:15px">{len(itens)} atividades: {", ".join(partes)}. Funcionam no celular, no tablet e no computador, sem instalar nada.</p>'
             f'<p style="margin-top:12px"><a class="bt" href="../../#degustacao">⏱️ Degustação grátis</a></p></div>'
             f'<div class="card"><div class="grade">{"".join(cartao(k, v, "../") for k, v in itens)}</div></div>{links_extra}')
    open(os.path.join(RAIZ, caminho), 'w').write(pagina(f'{h1} · Gamifica Educação', desc, corpo, caminho,
        '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>'))
    return caminho
os.makedirs(os.path.join(RAIZ, 'catalogo', 'conteudo'), exist_ok=True); os.makedirs(os.path.join(RAIZ, 'catalogo', 'etapa'), exist_ok=True)
CONTS = sorted({v['conteudo'] for v in J.values() if v.get('conteudo')}, key=sem_acento)
for c in CONTS:
    if c not in INTRO_CONT: print('⚠ conteúdo sem texto de apresentação em INTRO_CONT:', c)
nav_cont = '<div class="card"><h2>Outros temas</h2><p>' + ' · '.join(f'<a href="../conteudo/{slug(c)}.html">{e(c)}</a>' for c in CONTS) + '</p></div>'
nav_niv = '<div class="card"><h2>Por etapa de ensino</h2><p>' + ' · '.join(f'<a href="../etapa/{slug(n)}.html">{e(n)}</a>' for n in NIVEIS) + '</p></div>'
paginas_hub = []
for c in CONTS:
    it = [kv for kv in visiveis if kv[1].get('conteudo') == c or (kv[0] in GRUPOS and any(J[i].get('conteudo') == c for i in kv[1]['itens']))]
    intro = INTRO_CONT.get(c, f'Jogos, simuladores e ferramentas de {c} para usar em sala de aula.')
    paginas_hub.append(hub(f'catalogo/conteudo/{slug(c)}.html', f'{c}: jogos e atividades interativas', intro, it,
        (intro[:150] + f' {len(it)} atividades online.')[:300], nav_cont + nav_niv))
for n in NIVEIS:
    it = [kv for kv in visiveis if n in kv[1].get('nivel', [])]
    nome = {'Superior': 'Ensino Superior'}.get(n, n)
    paginas_hub.append(hub(f'catalogo/etapa/{slug(n)}.html', f'Jogos e simuladores para o {nome}', INTRO_NIVEL[n], it,
        (INTRO_NIVEL[n][:150] + f' {len(it)} atividades online.')[:300], nav_niv + nav_cont))
# links para as páginas de tema e etapa no catálogo principal
_ci = os.path.join(RAIZ, 'catalogo', 'index.html'); _cat = open(_ci, encoding='utf-8').read()
_nav = ('<div class="card" id="porTema"><h2>Navegue por tema</h2><p>' + ' · '.join(f'<a href="conteudo/{slug(c)}.html">{e(c)}</a>' for c in CONTS) +
        '</p><h2 style="margin-top:16px">Por etapa de ensino</h2><p>' + ' · '.join(f'<a href="etapa/{slug(n)}.html">{e(n)}</a>' for n in NIVEIS) + '</p></div>')
_cat = _cat.replace('<div class="card" id="depCat"', _nav + '<div class="card" id="depCat"', 1); open(_ci, 'w', encoding='utf-8').write(_cat)


# ---------- páginas dos grupos ----------
for g, v in GRUPOS.items():
    hub(f'catalogo/{g}.html', v['nome'], v['desc'], [(i, J[i]) for i in v['itens']], v['desc'][:300])
    _pg = os.path.join(RAIZ, 'catalogo', g + '.html'); _t = open(_pg, encoding='utf-8').read()
    # a página do grupo fica uma pasta acima das páginas de tema: ajusta os caminhos relativos dos cartões
    _m = re.search(r'<main id="conteudo">.*?</main>', _t, re.S).group(0)
    _m2 = _m.replace('href="../../', 'href="@@/').replace('href="../"', 'href="./"').replace('href="../', 'href="').replace('@@/', '../').replace('src="../../', 'src="../').replace('atividades: ', 'opções: ')
    open(_pg, 'w', encoding='utf-8').write(_t.replace(_m, _m2))
    paginas_hub.append(f'catalogo/{g}.html')

# ---------- Comece aqui: trilhas por ano e bimestre ----------
_PASSO = ['Comece por', 'Depois', 'Para fechar', 'Desafio extra']
def _trilha(t):
    bs = ''.join(f'<h3 style="margin-top:18px">{n + 1}º bimestre: {e(b["foco"])}</h3><div class="grade">' +
                 ''.join(f'<div><p style="margin:0 0 6px;font-weight:800">{m + 1}. {_PASSO[m]}</p>{cartao(i, J[i], "catalogo/").replace("catalogo/../", "")}</div>' for m, i in enumerate(b['itens'])) + '</div>'
                 for n, b in enumerate(t['bimestres']))
    return f'<section class="card" id="{slug(t["ano"])}"><h2>{e(t["ano"])}</h2>{bs}</section>'
_corpo = ('<div class="card hero"><h1>Comece aqui</h1><p class="sub">Encontre o ano da sua turma e siga a sequência do bimestre: do mais simples ao desafio.</p>'
          '<nav aria-label="Anos" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0 0">' + ''.join(f'<a class="tag" style="padding:8px 14px;white-space:nowrap" href="#{slug(t["ano"])}">{e(t["ano"])}</a>' for t in TRILHAS) + '</nav></div>'
          + ''.join(_trilha(t) for t in TRILHAS) +
          '<div class="card"><p>As trilhas são de Matemática. Do 6º ano ao Ensino Médio, a ordem dos conteúdos se apoia no Currículo Paulista; do 1º ao 5º ano, é uma sugestão do site com base na BNCC. Mude a ordem conforme a sua turma.</p><p><a class="bt" href="./#degustacao">⏱️ Fazer a degustação grátis</a><a class="bt sec" href="catalogo/">📚 Ver o catálogo</a></p></div>')
open(os.path.join(RAIZ, 'comece-aqui.html'), 'w').write(pagina('Comece aqui: atividades por ano e bimestre · Gamifica Educação', 'Sequências prontas de jogos e simuladores de Matemática para cada ano e bimestre, do 1º ano do Fundamental à 3ª série do Ensino Médio.', _corpo, 'comece-aqui.html'))

# ---------- dicas para professores (artigos) ----------
os.makedirs(os.path.join(RAIZ, 'dicas'), exist_ok=True)
def _lk(k): return f'<a href="../catalogo/{k}.html">{e(J[k]["nome"])}</a>' if k in J else ''
def _ex(c, n=3): return ', '.join([f'<a href="../catalogo/{k}.html">{e(v["nome"])}</a>' for k, v in ordenados if v.get('conteudo') == c][:n])
ARTIGO = f"""<p><a href="./">← Dicas para professores</a></p><article class="card">
<h1>Como usar jogos e simuladores nas aulas de Matemática</h1>
<p class="sub">Um roteiro prático, de professor para professor, para transformar o jogo em aprendizagem, inclusive com alunos que têm muita dificuldade.</p>
<h2>1. Comece pelo objetivo, não pelo jogo</h2>
<p>Antes de abrir qualquer atividade, defina o que a turma precisa aprender naquela aula: somar frações com denominadores diferentes, calcular um desconto, ler um gráfico. Depois escolha o jogo que treina exatamente isso. No <a href="../catalogo/">catálogo</a>, cada atividade mostra o tema, a etapa e, quando há, a habilidade da BNCC.</p>
<h2>2. Use o momento certo da aula</h2>
<ul><li><b>Abertura (5 a 10 min):</b> um desafio rápido no projetor desperta a turma e revela o que ela já sabe.</li>
<li><b>Depois da explicação:</b> o jogo vira prática guiada. É a hora em que o aluno erra, recebe o retorno na hora e tenta de novo.</li>
<li><b>Fechamento ou revisão:</b> um quiz ao vivo mostra quem entendeu e quem precisa de retomada.</li></ul>
<h2>3. Simulador: peça a previsão antes do clique</h2>
<p>O simulador rende mais quando o aluno arrisca um palpite antes de mudar o valor. Pergunte: “o que acontece com a área se dobrarmos o lado?”. Só depois movam o controle juntos. A diferença entre o palpite e o resultado é o que gera a aprendizagem.</p>
<h2>4. Para quem tem muita dificuldade: passos curtos</h2>
<ul><li>Comece pelo nível mais fácil, mesmo que pareça simples demais. A confiança vem antes da velocidade.</li>
<li>Jogue em duplas: um aluno joga e o outro explica a jogada em voz alta.</li>
<li>Valorize a melhora de cada um, e não só o ranking da turma.</li></ul>
<h2>5. Transforme o jogo em tarefa com nota</h2>
<p>No portal, em “Atribuir tarefas”, você gera um link para a turma. Os alunos jogam sem login, pelo celular, e a nota de cada um chega para você. O link também pode ser postado no Moodle, no Google Sala de Aula ou na Sala do Futuro.</p>
<h2>6. Feche sempre com uma conversa</h2>
<p>Dois minutos no fim fazem diferença: “qual foi a pergunta mais difícil?”, “que estratégia funcionou?”. É aí que o aluno percebe a Matemática por trás do jogo.</p>
<h2>Sugestões para começar</h2>
<ul><li><b>Números e operações:</b> {_ex('Números e operações')}.</li>
<li><b>Geometria plana:</b> {_ex('Geometria plana')}.</li>
<li><b>Educação Financeira:</b> {_ex('Educação Financeira')}.</li>
<li><b>Ao vivo com a turma:</b> {_ex('Ao vivo com a turma')}.</li></ul>
<p><a class="bt" href="../catalogo/">Ver o catálogo completo</a><a class="bt sec" href="../#degustacao">⏱️ Degustação grátis</a></p>
<p class="sub" style="font-size:15px">Por Prof. Dr. Haroldo Aleixo de Lima Junior, professor de Matemática da rede estadual de São Paulo e do Ensino Superior.</p>
</article>"""
_ld_art = {"@context": "https://schema.org", "@type": "Article", "headline": "Como usar jogos e simuladores nas aulas de Matemática", "inLanguage": "pt-BR",
           "author": {"@type": "Person", "name": "Prof. Dr. Haroldo Aleixo de Lima Junior"}, "publisher": {"@type": "Organization", "name": "Gamifica Educação"},
           "datePublished": "2026-12-10", "mainEntityOfPage": f"{SITE}/dicas/jogos-nas-aulas-de-matematica.html"}
open(os.path.join(RAIZ, 'dicas', 'jogos-nas-aulas-de-matematica.html'), 'w').write(pagina('Como usar jogos e simuladores nas aulas de Matemática · Gamifica Educação',
    'Roteiro prático para usar jogos e simuladores nas aulas de Matemática: objetivo, momento da aula, previsão no simulador, alunos com dificuldade e tarefas com nota.',
    ARTIGO, 'dicas/jogos-nas-aulas-de-matematica.html', '<script type="application/ld+json">' + json.dumps(_ld_art, ensure_ascii=False) + '</script>'))
def _cartoes(ks): return '<div class="grade">' + ''.join(cartao(k, J[k], '../catalogo/') for k in ks if k in J) + '</div>'
def _fecho(): return ('<p><a class="bt" href="../catalogo/">Ver o catálogo completo</a><a class="bt sec" href="../#degustacao">⏱️ Degustação grátis</a></p>'
    '<p class="sub" style="font-size:15px">Por Prof. Dr. Haroldo Aleixo de Lima Junior, professor de Matemática da rede estadual de São Paulo e do Ensino Superior.</p>')
ARTIGOS = [
 ('como-ensinar-fracoes-de-forma-ludica', 'Como ensinar frações de forma lúdica (e sem medo)', 'Frações',
  'Passo a passo para ensinar frações a alunos com dificuldade: do concreto ao abstrato, frações equivalentes, soma com denominadores diferentes e jogos para praticar.',
  """<p class="sub">Fração é um dos conteúdos que mais travam os alunos. A boa notícia: quando a ideia fica visível, o cálculo deixa de ser decoreba.</p>
<h2>1. Comece pelo concreto: a pizza antes do número</h2>
<p>Antes de escrever <b>1/4</b>, mostre uma pizza dividida em 4 pedaços iguais e pegue 1. O número de baixo (<b>denominador</b>) diz em quantas partes iguais o inteiro foi dividido; o de cima (<b>numerador</b>) diz quantas partes pegamos. Repita com barras, réguas e dinheiro.</p>
<h2>2. Frações equivalentes: o mesmo pedaço com outro nome</h2>
<p><b>1/2</b>, <b>2/4</b> e <b>4/8</b> são a mesma quantidade. Mostre lado a lado: metade de uma pizza continua sendo metade, mesmo cortada em mais pedaços. Regra que o aluno entende: multiplicar (ou dividir) em cima e embaixo pelo mesmo número não muda o valor.</p>
<h2>3. Somar com denominadores diferentes</h2>
<p>Exemplo: <b>1/2 + 1/3</b>. Os pedaços têm tamanhos diferentes, então não dá para somar direto. Trocamos os dois por pedaços do mesmo tamanho (sextos): <b>1/2 = 3/6</b> e <b>1/3 = 2/6</b>. Agora sim: <b>3/6 + 2/6 = 5/6</b>.</p>
<p><b>Erro comum:</b> somar em cima e embaixo (1/2 + 1/3 = 2/5). Peça para o aluno conferir no desenho: 2/5 é menor que 1/2, e somar não pode diminuir!</p>
<h2>4. Ligue fração, decimal e porcentagem</h2>
<p><b>1/4 = 0,25 = 25%</b>. Quando o aluno percebe que são três jeitos de escrever o mesmo valor, porcentagem e decimais ficam mais fáceis depois.</p>
<h2>Jogos e simuladores para praticar</h2>""",
  ['fracoes-visuais', 'memoria-fracoes-equivalentes', 'uno-fracoes-decimais', 'domino-equivalencias', 'memoria-fracao-decimal-porcentagem', 'compasso-que-fecha']),
 ('como-ensinar-porcentagem', 'Como ensinar porcentagem com situações do dia a dia', 'Porcentagem',
  'Como ensinar porcentagem para alunos com dificuldade: o que é, cálculo mental de 10% e 50%, descontos, aumentos e o erro do aumento seguido de desconto.',
  """<p class="sub">Porcentagem está no supermercado, no celular e no boleto. Por isso é o conteúdo perfeito para mostrar que a Matemática serve para a vida.</p>
<h2>1. O que é porcentagem</h2>
<p><b>%</b> quer dizer “a cada 100”. Então <b>20%</b> é 20 de cada 100, ou seja, <b>20/100 = 0,20</b>.</p>
<h2>2. Cálculo mental: comece por 10% e 50%</h2>
<ul><li><b>50%</b> é a metade: 50% de 80 = 40.</li><li><b>10%</b> é dividir por 10: 10% de 150 = 15.</li><li>A partir daí, monte o resto: <b>20%</b> de 150 = 2 × 15 = 30; <b>5%</b> é a metade de 10%.</li></ul>
<h2>3. Desconto e aumento</h2>
<p>Uma blusa de <b>R$ 150</b> com <b>20% de desconto</b>: 20% de 150 = 30, então o preço final é <b>150 − 30 = R$ 120</b>. Atalho: pagar 80% do preço, ou seja, <b>150 × 0,8 = 120</b>.</p>
<p>Aumento de 10% em R$ 200: <b>200 × 1,1 = R$ 220</b>.</p>
<h2>4. A pegadinha que vale uma aula inteira</h2>
<p>Um produto sobe 10% e depois tem 10% de desconto. Volta ao preço original? <b>Não!</b> Com R$ 100: sobe para 100 × 1,1 = 110; depois 110 × 0,9 = <b>R$ 99</b>. Peça que os alunos apostem antes de calcular.</p>
<h2>Jogos para praticar</h2>""",
  ['invasao-alienigena', 'supermercado-inteligente', 'mercadinho-3d-pro', 'memoria-fracao-decimal-porcentagem', 'show-da-proporcao', 'domino-equivalencias']),
 ('educacao-financeira-na-escola', 'Educação Financeira na escola: como trabalhar com jogos e simuladores', 'Educação Financeira',
  'Ideias para trabalhar Educação Financeira na escola: orçamento, poupança, juros compostos, cartão de crédito e golpes, com jogos e simuladores prontos para a sala.',
  """<p class="sub">Os alunos vão lidar com salário, cartão, Pix e apostas muito cedo. A escola é o lugar para errar com dinheiro de mentira, antes de errar com o de verdade.</p>
<h2>1. Comece pelo orçamento</h2>
<p>Dê a cada grupo um salário e uma lista de contas (aluguel, comida, transporte, lazer). A pergunta é simples: <b>sobra ou falta?</b> Depois coloque um imprevisto, como um remédio ou um conserto, e discuta a importância da reserva de emergência.</p>
<h2>2. Juros compostos: o tempo trabalha a favor (ou contra)</h2>
<p>Nos juros compostos, o juro de cada mês entra na conta do mês seguinte. A fórmula é <b>M = C · (1 + i)<sup>t</sup></b>, em que <b>M</b> é o montante final, <b>C</b> é o capital inicial, <b>i</b> é a taxa por período (em decimal) e <b>t</b> é o número de períodos.</p>
<p>Exemplo: R$ 1.000 a 2% ao mês por 12 meses: <b>M = 1000 · 1,02<sup>12</sup> ≈ R$ 1.268,24</b>. A mesma conta mostra por que uma dívida no cartão cresce tão rápido.</p>
<h2>3. Cartão, crédito e golpes</h2>
<p>Simule a fatura: o que acontece se o aluno paga só o mínimo? Compare o valor da compra com o total pago no fim. Aproveite para falar de golpes do Pix, links falsos e da matemática das apostas: a chance média é sempre de perder.</p>
<h2>4. Feche com uma decisão</h2>
<p>Termine cada atividade com uma escolha: “com o que você aprendeu, o que faria diferente?”. É essa decisão que transforma o cálculo em atitude.</p>
<h2>Jogos e simuladores para a sala</h2>""",
  ['orcamento-em-familia', 'armadilha-cartao', 'jornada-financeira', 'missao-cidadao-consciente', 'investcity', 'financiamento-sac-price']),
 ('quiz-ao-vivo-na-sala-de-aula', 'Quiz ao vivo na sala de aula: como engajar a turma toda', 'Quiz ao vivo',
  'Como usar quiz ao vivo, enquetes e cartões de resposta em sala de aula: com celular ou sem internet, para diagnóstico, revisão e participação de todos os alunos.',
  """<p class="sub">Quando a turma inteira responde ao mesmo tempo, ninguém fica escondido no fundo da sala, e o professor vê na hora quem entendeu.</p>
<h2>1. Para que serve o quiz ao vivo</h2>
<ul><li><b>Diagnóstico:</b> 5 perguntas no início da aula mostram o que a turma já sabe.</li><li><b>Checagem no meio:</b> uma pergunta depois da explicação. Se menos da metade acertar, vale retomar antes de seguir.</li><li><b>Revisão:</b> antes da prova, com ranking e pódio, a revisão vira campeonato.</li></ul>
<h2>2. Com celular ou sem internet</h2>
<p>Se os alunos têm celular, eles entram pelo código e respondem na hora. Se não têm, use <b>cartões impressos</b>: cada aluno levanta o seu cartão e o celular do professor lê as respostas da turma toda de uma vez.</p>
<h2>3. Boas perguntas fazem o quiz</h2>
<p>Prefira perguntas curtas, com alternativas que representem erros comuns. Exemplo: “Quanto é 1/2 + 1/3?” com as opções <b>5/6</b>, <b>2/5</b>, <b>2/6</b> e <b>1/6</b>. Quem marca 2/5 somou em cima e embaixo, e você já sabe o que retomar.</p>
<h2>4. Enquete e nuvem de palavras</h2>
<p>Para abrir um tema, pergunte “o que vem à sua cabeça quando ouve <i>juros</i>?” e projete a nuvem de palavras. As respostas são anônimas, então até os mais tímidos participam.</p>
<h2>Ferramentas ao vivo</h2>""",
  ['quiz-ao-vivo', 'gamifica-cards', 'enquete-ao-vivo', 'mural-eletronico']),
 ('teorema-de-pitagoras-na-pratica', 'Teorema de Pitágoras na prática: como ensinar com significado', 'Teorema de Pitágoras',
  'Como ensinar o Teorema de Pitágoras com significado: a ideia das áreas, o triângulo 3, 4, 5, aplicações reais em rampas, escadas e telas, e simuladores 3D.',
  """<p class="sub">Decorar a² = b² + c² é fácil. Difícil é saber quando usar. O segredo é mostrar de onde a fórmula vem.</p>
<h2>1. A ideia: áreas de quadrados</h2>
<p>Em todo <b>triângulo retângulo</b>, a área do quadrado construído sobre a <b>hipotenusa</b> (o lado maior, oposto ao ângulo reto) é igual à soma das áreas dos quadrados construídos sobre os <b>catetos</b> (os outros dois lados):</p>
<p style="text-align:center;font-size:1.3rem"><b>a² = b² + c²</b></p>
<p>em que <b>a</b> é a hipotenusa e <b>b</b> e <b>c</b> são os catetos.</p>
<h2>2. O triângulo 3, 4, 5</h2>
<p>Catetos 3 e 4: <b>3² + 4² = 9 + 16 = 25</b>, e <b>√25 = 5</b>. Com um barbante de 12 nós (3 + 4 + 5) os pedreiros conferem se uma parede está no esquadro. Faça isso com a turma no pátio!</p>
<h2>3. Situações reais</h2>
<ul><li><b>Escada:</b> uma escada de 5 m encostada a 3 m da parede alcança 4 m de altura.</li><li><b>Tela da TV:</b> as polegadas medem a diagonal, que é a hipotenusa.</li><li><b>Rampa de acessibilidade:</b> altura e comprimento no chão dão o tamanho da rampa.</li></ul>
<h2>4. Erro comum</h2>
<p>Usar a fórmula em triângulos que não são retângulos, ou colocar a hipotenusa no lugar de um cateto. Peça sempre: “onde está o ângulo reto? Qual lado está de frente para ele?”.</p>
<h2>Simuladores para ver o teorema funcionando</h2>""",
  ['pitagoras-agua-3d', 'simulador-pitagoras-trigonometria', 'geoplano', 'missao-trigonometria']),
 ('como-ensinar-potencias-e-raizes', 'Como ensinar potências e raízes quadradas para alunos com dificuldade', 'Potências e raízes',
  'Como ensinar potenciação e radiciação a alunos com dificuldade: multiplicação repetida, quadrados no papel, raiz como caminho de volta, erros comuns e jogos.',
  """<p class="sub">Muitos alunos chegam ao 8º ano achando que 2<sup>3</sup> é 6. Não é falta de atenção: ninguém mostrou o que a potência representa.</p>
<h2>1. Potência é multiplicação repetida</h2>
<p>Comece com a definição em palavras simples. Em <b>a<sup>n</sup></b>, a <b>base a</b> é o número que se repete e o <b>expoente n</b> diz quantas vezes ele aparece na multiplicação.</p>
<p style="text-align:center;font-size:1.2rem"><b>2<sup>3</sup> = 2 × 2 × 2 = 8</b></p>
<p>Leia em voz alta com a turma: “dois elevado a três é o dois multiplicado por ele mesmo três vezes”. Peça que o aluno sempre escreva a multiplicação por extenso antes do resultado, pelo menos nas primeiras semanas.</p>
<p><b>Erro comum:</b> multiplicar a base pelo expoente (2<sup>3</sup> = 2 × 3 = 6). A conta escrita por extenso desfaz esse engano na hora.</p>
<h2>2. O quadrado no papel quadriculado</h2>
<p>Por que 3<sup>2</sup> se lê “três ao quadrado”? Porque um quadrado de lado 3 tem 3 × 3 = <b>9</b> quadradinhos. Peça que os alunos pintem quadrados de lado 1, 2, 3, 4 e 5 e contem: 1, 4, 9, 16 e 25. Esses são os <b>quadrados perfeitos</b>.</p>
<p>No dia a dia: um quarto de 4 m por 4 m precisa de 4<sup>2</sup> = 16 placas de piso de 1 m por 1 m. Com o cubo é igual: uma caixa com 2 cubinhos de comprimento, 2 de largura e 2 de altura guarda 2<sup>3</sup> = 8 cubinhos.</p>
<h2>3. A raiz quadrada é o caminho de volta</h2>
<p>Se a potência parte do lado e chega à área, a raiz quadrada faz o contrário: parte da área e descobre o lado. <b>√49 = 7</b> porque <b>7<sup>2</sup> = 49</b>.</p>
<p><b>Exemplo resolvido:</b> um terreno quadrado tem 64 m² de área. Quantos metros de cerca são necessários para contorná-lo?</p>
<ul><li>Passo 1: o lado é o número que, ao quadrado, dá 64. Como 8 × 8 = 64, o lado mede √64 = 8 m.</li>
<li>Passo 2: o quadrado tem 4 lados iguais, então a cerca mede 4 × 8 = 32 m.</li></ul>
<p><b>Erro comum:</b> dividir por 2 (√64 = 32). Peça a prova real: 32 × 32 dá 1 024, muito longe de 64.</p>
<h2>4. Raízes que não são exatas</h2>
<p>Quanto é √20? Não há número inteiro que, ao quadrado, dê 20. Mas 4<sup>2</sup> = 16 e 5<sup>2</sup> = 25, então √20 fica <b>entre 4 e 5</b>, mais perto de 4. Na calculadora, √20 ≈ 4,47.</p>
<p><b>Outro cuidado:</b> a raiz de uma soma não é a soma das raízes. √(9 + 16) = √25 = 5, enquanto √9 + √16 = 3 + 4 = 7.</p>
<h2>5. Para a próxima aula</h2>
<p>Entregue papel quadriculado e peça que cada dupla recorte quadrados de lado 1 a 10, escrevendo atrás a área. Depois, faça um jogo rápido: você fala uma área (“81!”) e as duplas levantam o quadrado certo, dizendo o lado em voz alta (“raiz de 81 é 9!”). Em dez minutos a turma pratica potência e raiz ao mesmo tempo, e o material fica na sala para consultas.</p>
<h2>Jogos e simuladores para praticar</h2>""",
  ['memoria-potencia-valor', 'memoria-raiz-valor', 'uno-potenciacao', 'uno-radiciacao', 'potencia-raiz-turbo', 'sete-leis-fundamentais'], '2026-12-13'),
 ('como-ensinar-areas-de-figuras-planas', 'Como ensinar áreas de figuras planas: do quadradinho à fórmula', 'Áreas de figuras planas',
  'Como ensinar áreas de figuras planas a alunos com dificuldade: contar quadradinhos, retângulo, triângulo, exemplo resolvido, erros comuns e jogos.',
  '<p class="sub">Muitos alunos decoram “base vezes altura” e, na hora do problema, multiplicam qualquer par de números que aparece. Antes da fórmula, eles precisam ver o que a área mede.</p>\n<h2>1. Área é contar quadradinhos</h2>\n<p>Desenhe na lousa quadriculada um retângulo com 4 quadradinhos de comprimento e 3 de altura e peça que a turma conte quantos quadradinhos cabem dentro: são <b>12</b>. Essa é a área. Se cada quadradinho tem 1 m de lado, a área é <b>12 m<sup>2</sup></b> (lê-se “doze metros quadrados”).</p>\n<p>Só depois de contar algumas vezes, mostre o atalho: 4 fileiras de 3, ou seja, 4 × 3 = 12. A fórmula nasce da contagem.</p>\n<h2>2. Retângulo e paralelogramo</h2>\n<p style="text-align:center;font-size:1.2rem"><b>A = b · h</b></p>\n<p>em que <b>A</b> é a área, <b>b</b> é a base (o lado de baixo) e <b>h</b> é a altura (a distância de cima até a base, sempre na vertical).</p>\n<p>No paralelogramo vale a mesma fórmula. Recorte um paralelogramo de papel, corte o triângulo de uma ponta e encaixe do outro lado: vira um retângulo com a mesma base e a mesma altura. Com base 5 cm e altura 3 cm, a área é 5 · 3 = <b>15 cm<sup>2</sup></b>.</p>\n<h2>3. Triângulo: metade do retângulo</h2>\n<p>Dobre um retângulo de papel na diagonal e corte: saem dois triângulos iguais. Por isso:</p>\n<p style="text-align:center;font-size:1.2rem"><b>A = <span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15"><span style="border-bottom:1.5px solid currentColor;padding:0 3px">b · h</span><span>2</span></span></b></p>\n<p>com <b>b</b> = base e <b>h</b> = altura do triângulo. Um canteiro triangular com base 6 m e altura 4 m tem área <span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15"><span style="border-bottom:1.5px solid currentColor;padding:0 3px">6 · 4</span><span>2</span></span> = <span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15"><span style="border-bottom:1.5px solid currentColor;padding:0 3px">24</span><span>2</span></span> = <b>12 m<sup>2</sup></b>.</p>\n<h2>4. Exemplo resolvido: quanto de parede vai ser pintado?</h2>\n<p>Uma parede tem 5 m de comprimento e 2,8 m de altura. Nela há uma porta de 0,8 m por 2,1 m. Qual é a área a pintar?</p>\n<ul><li><b>Passo 1</b> (parede inteira): 5 · 2,8 = 14 m<sup>2</sup>.</li>\n<li><b>Passo 2</b> (porta, que não leva tinta): 0,8 · 2,1 = 1,68 m<sup>2</sup>.</li>\n<li><b>Passo 3</b> (tirar a porta): 14 − 1,68 = <b>12,32 m<sup>2</sup></b>.</li></ul>\n<p>Peça que o aluno faça um desenho antes de calcular. Com o desenho, fica claro por que a porta é subtraída.</p>\n<h2>5. Erros comuns</h2>\n<ul><li><b>Confundir área com perímetro.</b> No retângulo de 4 m por 3 m, o perímetro (a volta) é 4 + 3 + 4 + 3 = 14 m; a área (o que cabe dentro) é 12 m<sup>2</sup>. Pergunte: “vou comprar rodapé ou piso?”.</li>\n<li><b>Usar o lado inclinado como altura</b> no triângulo e no paralelogramo. A altura forma ângulo reto com a base: use o canto de uma folha para conferir.</li>\n<li><b>Esquecer de dividir por 2</b> no triângulo e <b>escrever m em vez de m<sup>2</sup></b> no resultado.</li></ul>\n<h2>6. Para a próxima aula</h2>\n<p>Leve uma trena e peça que os grupos meçam o chão da sala e a porta. Cada grupo calcula quantas placas de piso de 1 m por 1 m seriam necessárias e quantos metros de rodapé cabem na volta. Comparar as duas respostas fixa a diferença entre área e perímetro melhor do que qualquer definição.</p>\n<h2>Jogos e simuladores para praticar</h2>',
  ['parque-das-formas-areas', 'memoria-areas', 'geoplano', 'tangram-3d', 'aventura-do-pi'], '2026-12-20'),
 ('como-ensinar-funcao-do-2-grau', 'Como ensinar função do 2º grau: da tabela à parábola', 'Função do 2º grau',
  'Como ensinar função do 2º grau a alunos com dificuldade: tabela e gráfico, papel de a, b e c, raízes, vértice, exemplo resolvido e erro comum.',
  '<p class="sub">Quando a função do 2º grau chega, o aluno que já se perdia nas contas vê aparecer delta, Bhaskara e vértice de uma vez. Dá para ir por partes, começando pelo desenho.</p>\n<h2>1. Comece pela tabela e pelo gráfico de y = x<sup>2</sup></h2>\n<p>Antes de qualquer fórmula, monte com a turma a tabela de <b>f(x) = x<sup>2</sup></b>: para x = −2, −1, 0, 1 e 2, os valores são 4, 1, 0, 1 e 4. Marque os pontos e ligue com uma curva: surge a <b>parábola</b>, e o aluno nota a simetria (−2 e 2 dão o mesmo resultado).</p>\n<h2>2. O que cada letra faz</h2>\n<p>A forma geral é <b>f(x) = ax<sup>2</sup> + bx + c</b>, com a ≠ 0. Em que:</p>\n<ul><li><b>x</b> é o valor de entrada e <b>f(x)</b> é o valor de saída;</li><li><b>a</b> decide a abertura: se a &gt; 0, a parábola abre para cima (sorriso); se a &lt; 0, abre para baixo;</li><li><b>c</b> é onde a parábola corta o eixo y, porque f(0) = c;</li><li><b>b</b> mexe na posição do vértice para os lados.</li></ul>\n<h2>3. Exemplo resolvido: f(x) = x<sup>2</sup> − 6x + 8</h2>\n<p>Aqui a = 1, b = −6 e c = 8.</p>\n<ul><li><b>Passo 1, discriminante:</b> Δ = b<sup>2</sup> − 4ac = (−6)<sup>2</sup> − 4 · 1 · 8 = 36 − 32 = 4. Como Δ &gt; 0, há duas raízes.</li>\n<li><b>Passo 2, raízes:</b> x = <span style="display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 4px"><span style="border-bottom:2px solid;padding:0 4px">−b ± √Δ</span><span>2a</span></span> = <span style="display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 4px"><span style="border-bottom:2px solid;padding:0 4px">6 ± 2</span><span>2</span></span>, então x = 4 ou x = 2. São os pontos em que a parábola corta o eixo x.</li>\n<li><b>Passo 3, vértice:</b> x<sub>v</sub> = <span style="display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 4px"><span style="border-bottom:2px solid;padding:0 4px">−b</span><span>2a</span></span> = <span style="display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 4px"><span style="border-bottom:2px solid;padding:0 4px">6</span><span>2</span></span> = 3 e y<sub>v</sub> = f(3) = 9 − 18 + 8 = −1. O vértice é (3, −1), o ponto mais baixo.</li>\n<li><b>Passo 4, prova real:</b> f(2) = 4 − 12 + 8 = 0 e f(4) = 16 − 24 + 8 = 0. Confere.</li></ul>\n<h2>4. Uma situação do dia a dia</h2>\n<p>Uma bola é chutada para cima e sua altura, em metros, é <b>h(t) = −5t<sup>2</sup> + 20t</b>, em que <b>t</b> é o tempo em segundos. Como a = −5, a parábola abre para baixo e o vértice é a altura máxima: t<sub>v</sub> = <span style="display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 4px"><span style="border-bottom:2px solid;padding:0 4px">−20</span><span>2 · (−5)</span></span> = 2 s e h(2) = −20 + 40 = 20 m. A bola volta ao chão quando h(t) = 0, ou seja, em t = 4 s.</p>\n<h2>5. O erro mais comum: o sinal do quadrado</h2>\n<p>Ao calcular f(−1) em f(x) = x<sup>2</sup> − 6x + 8, muitos escrevem −1<sup>2</sup> = −1 e chegam a 13. O certo é (−1)<sup>2</sup> = 1, e f(−1) = 1 + 6 + 8 = 15. No delta, o mesmo erro vira (−6)<sup>2</sup> = −36. Combine com a turma: <b>número negativo no lugar de x vai sempre entre parênteses</b>.</p>\n<h2>6. Para a próxima aula</h2>\n<p>Divida a turma em grupos e dê a cada um uma função diferente. Cada grupo monta a tabela com cinco valores de x em volta do vértice, desenha a parábola num cartaz quadriculado e marca raízes e vértice. Na parede, a turma compara: o que muda quando o a é negativo? E quando o c aumenta? Confira num dos simuladores abaixo.</p>\n<h2>Jogos e simuladores para praticar</h2>',
  ['detetive-da-parabola', 'laboratorio-de-funcoes', 'missao-bhaskara', 'calculadora-grafica'], '2026-12-27'),
]
for _s, _t, _tema, _d, _html, _ks, *_dt in ARTIGOS:
    _c = f'<p><a href="./">← Dicas para professores</a></p><article class="card"><h1>{e(_t)}</h1>{_html}{_cartoes(_ks)}{_fecho()}</article>'
    _ld = {"@context": "https://schema.org", "@type": "Article", "headline": _t, "description": _d, "inLanguage": "pt-BR", "about": _tema,
           "author": {"@type": "Person", "name": "Prof. Dr. Haroldo Aleixo de Lima Junior"}, "publisher": {"@type": "Organization", "name": "Gamifica Educação"},
           "datePublished": (_dt[0] if _dt else "2026-12-10"), "mainEntityOfPage": f"{SITE}/dicas/{_s}.html"}
    open(os.path.join(RAIZ, 'dicas', _s + '.html'), 'w').write(pagina(f'{_t} · Gamifica Educação' if len(_t) < 52 else _t, _d, _c, f'dicas/{_s}.html',
        '<script type="application/ld+json">' + json.dumps(_ld, ensure_ascii=False) + '</script>'))
    paginas_hub.append(f'dicas/{_s}.html')
DICAS_IDX = ('<div class="card hero"><h1>Dicas para professores</h1><p class="sub">Ideias práticas para usar jogos, simuladores e ferramentas digitais em sala de aula.</p></div>'
             '<div class="card"><h2><a href="jogos-nas-aulas-de-matematica.html">Como usar jogos e simuladores nas aulas de Matemática</a></h2>'
             '<p>Um roteiro em seis passos: do objetivo da aula à conversa final, com atenção aos alunos que têm mais dificuldade.</p></div>'
             + ''.join(f'<div class="card"><h2><a href="{_s}.html">{e(_t)}</a></h2><p>{e(_d)}</p></div>' for _s, _t, _tema, _d, _h, _k, *_x in reversed(ARTIGOS)))
open(os.path.join(RAIZ, 'dicas', 'index.html'), 'w').write(pagina('Dicas para professores · Gamifica Educação',
    'Dicas práticas para professores usarem jogos, simuladores e ferramentas digitais em sala de aula.', DICAS_IDX, 'dicas/'))
paginas_hub += ['dicas/', 'dicas/jogos-nas-aulas-de-matematica.html']

# ---------- sitemap e robots ----------
urls = ['', 'comece-aqui.html', 'catalogo/', 'mural/', 'novidades.html', 'como-funciona.html', 'sobre.html', 'privacidade.html', 'termos.html', 'vivo/', 'enquete/'] + [p for p in paginas_hub] + [f'catalogo/{k}.html' for k, _ in ordenados]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(
    f'  <url><loc>{SITE}/{u}</loc><lastmod>{HOJE}</lastmod></url>\n' for u in urls) + '</urlset>\n'
open(os.path.join(RAIZ, 'sitemap.xml'), 'w').write(sm)
open(os.path.join(RAIZ, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\nDisallow: /protegido/\nDisallow: /_ferramentas/\nDisallow: /turma/\nAllow: /turma/*.js\nAllow: /turma/*.css\n\nSitemap: {SITE}/sitemap.xml\n')
# mantém o número de aplicações da página inicial (descrição e redes sociais) sempre igual ao do catálogo
_h = open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()
_n = re.sub(r'\b\d+ jogos, simuladores e ferramentas educacionais', f'{TOTAL} jogos, simuladores e ferramentas educacionais', _h)
_n = re.sub(r'\b\d+ aplicações', f'{TOTAL} aplicações', _n)
if _n != _h: open(os.path.join(RAIZ, 'index.html'), 'w', encoding='utf-8').write(_n)

# ---------- apresentação da página inicial já pronta no HTML (aparece antes do JavaScript; o site a troca pela versão com botões ativos) ----------
_ih = open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()
_caps = re.findall(r"'([a-z0-9-]+)':1", re.search(r'var CAPTURAS = \{(.*?)\};', _ih, re.S).group(1))
_top = [k for k in _caps if k in J and tipo(J[k]) not in ('ferramenta', 'livro') and J[k].get('conteudo') != 'Formação docente e concursos'][:6]
_hero = ('<div class="lp lp-pre"><section class="lp-hero" aria-label="Apresentação"><div class="lp-esq"><span class="lp-pill">🎓 Feito por professor, para a sala de aula</span>'
 '<h2>Jogos e simuladores para a turma aprender de forma <em>lúdica</em></h2>'
 f'<p>{TOTAL} atividades prontas para a sua aula. A turma joga pelo celular, por um link, e as notas já chegam prontas para você, sem corrigir nada à mão.</p>'
 '<div class="lp-cta"><button type="button" class="grande">⏱️ Experimentar grátis · 10 min</button><button type="button" class="sec">💳 Assinar por R$ 14,90 ao mês</button><a href="catalogo/" class="sec">📚 Ver o catálogo</a></div>'
 '<ul class="lp-chips"><li>✔ Sem instalar nada</li><li>✔ Celular, tablet e computador</li><li>✔ Habilidades da BNCC indicadas</li></ul>'
 '<p class="lp-micro"><b>Menos de R$ 0,34 por dia no plano anual</b> · Pix ou cartão · 7 dias para desistir</p></div><div class="lp-telas">'
 + ''.join(f'<a href="catalogo/{k}.html"><img src="capturas/{k}.webp" alt="Tela do jogo {e(J[k]["nome"])}" width="640" height="400"></a>' for k in _top)
 + '<p>✨ Últimos lançamentos: clique para conhecer cada um</p></div></section></div>')
_novo = re.sub(r'<!--apresentacao-->.*?<!--/apresentacao-->', lambda m: '<!--apresentacao-->' + _hero + '<!--/apresentacao-->', _ih, flags=re.S)
if _novo != _ih: open(os.path.join(RAIZ, 'index.html'), 'w', encoding='utf-8').write(_novo)
print(f'{TOTAL} aplicações · {len(urls)} URLs no sitemap')

# ---------------------------------------------------------------------------
# Conferência automática do catálogo: roda a cada publicação.
# Aponta tudo o que falta atualizar quando entra um jogo, simulador ou ferramenta novo.
# ---------------------------------------------------------------------------
import sys
J_TODOS = json.loads(subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.JOGOS))",
                                     os.path.join(RAIZ, 'turma', 'jogos.js')], capture_output=True, text=True, check=True).stdout)
idx = open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()
m_ic = re.search(r"var ICONE_CONTEUDO = \{(.*?)\};", idx)
ICONES = set(re.findall(r"'([^']+)':", m_ic.group(1))) if m_ic else set()
m_or = re.search(r"var ORDEM_CONTEUDOS = \[(.*?)\];", idx)
ORDEM = set(re.findall(r"'([^']+)'", m_or.group(1))) if m_or else set()
prot = {f[:-5] for f in os.listdir(os.path.join(RAIZ, 'protegido')) if f.endswith('.json') and not f.startswith('chave')}
SEM_ARQUIVO = {'mural-eletronico'}          # abre por página própria (mural/), não pelo cofre
BNCC = json.load(open(os.path.join(RAIZ, '_ferramentas', 'bncc-codigos.json'), encoding='utf-8'))   # códigos e textos oficiais
pend = []
for k, v in J_TODOS.items():
    if k == 'demo-porcentagem': continue
    t = tipo(v)
    for campo in ('nome', 'tema', 'desc', 'emoji', 'cor'):
        if not v.get(campo): pend.append(f'{k}: falta "{campo}"')
    if v.get('cor') and v['cor'] not in COR: pend.append(f'{k}: cor desconhecida "{v["cor"]}"')
    niv = v.get('nivel') or []
    if not niv: pend.append(f'{k}: falta a etapa ("nivel")')
    for n in niv:
        if n not in NIVEIS: pend.append(f'{k}: etapa fora da lista "{n}" (use {", ".join(NIVEIS)})')
    if True:
        c = v.get('conteudo')
        if not c: pend.append(f'{k}: falta o conteúdo ("conteudo") para os filtros')
        elif c not in ICONES or c not in ORDEM: pend.append(f'{k}: conteúdo "{c}" sem ícone/ordem no index.html (ICONE_CONTEUDO e ORDEM_CONTEUDOS)')
    for c in v.get('bncc') or []:
        if c not in BNCC: pend.append(f'{k}: código "{c}" não existe na BNCC')
    if v.get('tema') in NIVEIS: pend.append(f'{k}: o tema não pode ser a etapa ("{v["tema"]}")')
    if k not in prot and k not in SEM_ARQUIVO: pend.append(f'{k}: falta protegido/{k}.json (rode proteger.mjs)')
# ids antigos mantidos só para links já compartilhados (o jogo foi incorporado a outro)
APELIDOS = {'missao-pefm-sp-ciencias': 'missao-fgv-ciencias-see-sp'}
for k in sorted(prot - set(J_TODOS) - set(APELIDOS)):
    if k.startswith(tuple(f'livro-mn{n}-' for n in range(1,100))): continue  # partes cifradas do livro digital (abertas pelo leitor)
    pend.append(f'protegido/{k}.json sem item no catálogo (turma/jogos.js)')
for n in json.load(open(os.path.join(RAIZ, 'turma', 'novidades.json'), encoding='utf-8')):
    jid = n.get('jogo') or n.get('id')
    if jid and jid not in J_TODOS: pend.append(f'novidade "{n.get("titulo")}" aponta para jogo inexistente "{jid}"')
# rodapé com o total sempre em dia ("mais de N aplicações", N em dezenas)
dez = (TOTAL // 10) * 10
novo_idx = re.sub(r'<span id="totalApps">[^<]*</span>', f'<span id="totalApps">{TOTAL}</span>', idx)
if novo_idx != idx: open(os.path.join(RAIZ, 'index.html'), 'w', encoding='utf-8').write(novo_idx)
if pend:
    print('⚠ PENDÊNCIAS NO CATÁLOGO (' + str(len(pend)) + '):')
    for x in pend: print('  - ' + x)
    sys.exit(2)
print('✔ Catálogo conferido: todos os itens com conteúdo, etapa, tema, ícone, arquivo e novidades em dia.')
