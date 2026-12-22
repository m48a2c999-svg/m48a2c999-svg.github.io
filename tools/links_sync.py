#!/usr/bin/env python3
"""ELMO 링크 동기화 — data/links.json 하나만 고치면 모든 곳이 같이 바뀝니다.

사용법 (저장소들이 같은 폴더에 나란히 있을 때):
  python3 tools/links_sync.py --root ..            # 반영
  python3 tools/links_sync.py --root .. --check    # 바뀔 곳만 보여주고 파일은 그대로
  python3 tools/links_sync.py --from-csv links.csv # 시트에서 내려받은 CSV로 links.json 갱신 후 반영

반영 대상:
  m48a2c999-svg.github.io : elmo/index.html 링크 목록, brands/index.html 푸터, elmo/blog/config.json 푸터
  bombata-kr-site         : index.html 푸터 링크 줄, blog/config.json 푸터
  yeonlink-site           : index.html 푸터 링크 줄, blog/config.json 푸터
  ria-menorca-kr-site     : index.html 푸터 링크 줄
  data/blogger-gadget.html: 구글 블로거 4곳 '브랜드 · 채널 Links' 위젯 HTML (바뀌면 블로거에 붙여 넣기)
  data/links.csv          : 시트 '공개 링크 (마스터)' 탭과 같은 표
블로그 config 푸터가 바뀌면 각 저장소에서 tools/blog_build.py 를 다시 돌려야 블로그 페이지에 반영됩니다(출력에 표시).
"""
import argparse, csv, html, io, json, os, re, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = os.path.join(HERE, 'data', 'links.json')
M = '<!--ELMO-LINKS:{k}-->'
E = '<!--/ELMO-LINKS-->'
CSV_HEAD = ['그룹(한)', '그룹(영)', 'id', '이름(한)', '설명(영)', '짧은 이름', '주소']


def load():
    with open(J, encoding='utf-8') as f:
        return json.load(f)


def index(d):
    out = {}
    for g in d['groups']:
        for l in g['links']:
            out[l['id']] = dict(l, gko=g['ko'], gen=g['en'])
    return out


def a(l, style=''):
    st = f' style="{style}"' if style else ''
    return f'<a href="{html.escape(l["url"])}"{st}>{html.escape(l["short"])}</a>'


def strip(d, ix, key, style=''):
    return ' · '.join(a(ix[i], style) for i in d['strips'][key])


def js_list(d):
    rows = []
    for g in d['groups']:
        rows.append(f" [{json.dumps(g['ko'], ensure_ascii=False)},{json.dumps(g['en'], ensure_ascii=False)}]")
        for l in g['links']:
            rows.append(' [' + ','.join(json.dumps(l[k], ensure_ascii=False) for k in ('ko', 'en', 'url')) + ']')
    return 'const L=[\n' + ',\n'.join(rows) + '\n];'


def gadget(d, ix):
    lis = []
    for i, name, note in d['blogger_gadget']:
        lis.append(f'<li><a href="{html.escape(ix[i]["url"])}">{name}</a>' + (f' · {html.escape(note)}' if note else '') + '</li>')
    soc = ' · '.join(f'<a href="{html.escape(ix[i]["url"])}">{html.escape(ix[i]["short"] if ix[i]["short"] != "Instagram" else "Instagram " + ix[i]["en"])}</a>' for i in d['blogger_gadget_social'])
    lis.append(f'<li>{soc}</li>')
    return '<ul style="list-style:none;padding:0;margin:0;line-height:1.9">' + ''.join(lis) + '</ul>\n'


def widget_js(d, ix):
    # 블로거 위젯이 이 파일을 불러와 목록을 그린다 → 블로거를 직접 고치지 않아도 바뀜
    return ('/* ELMO links widget — tools/links_sync.py 가 만듦. 직접 고치지 마세요. */\n'
            '(function(){var h=' + json.dumps(gadget(d, ix).strip(), ensure_ascii=False) + ';'
            'var els=document.querySelectorAll(".elmo-links");for(var i=0;i<els.length;i++){els[i].innerHTML=h;}})();\n')


SW_TAG = '<script src="https://m48a2c999-svg.github.io/data/elmo-switcher.js" defer></script>'


def switcher_js(d, ix):
    s = d['switcher']
    data = {'url': ix['brands']['url']}
    tpl = open(os.path.join(HERE, 'tools', 'switcher.template.js'), encoding='utf-8').read()
    return tpl.replace('__DATA__', json.dumps(data, ensure_ascii=False))


def add_tag(text):
    if 'elmo-switcher.js' in text or '</body>' not in text:
        return text
    i = text.rfind('</body>')
    return text[:i] + SW_TAG + '\n' + text[i:]


def sitemap_xml(G):
    """루트 sitemap.xml — 고정 페이지 + ELMO 노트 글 전체(날짜 포함)."""
    base = 'https://m48a2c999-svg.github.io'
    urls = [('/elmo/', None), ('/elmo/blog/', None), ('/brands/', None), ('/customart/', None)]
    pdir = os.path.join(G, 'elmo', 'blog', 'posts')
    latest = ''
    for f in sorted(os.listdir(pdir)) if os.path.isdir(pdir) else []:
        if not f.endswith('.md'):
            continue
        head = open(os.path.join(pdir, f), encoding='utf-8').read(800)
        m = re.search(r'^date:\s*(\d{4}-\d{2}-\d{2})', head, re.M)
        d = m.group(1) if m else None
        latest = max(latest, d or '')
        urls.append((f'/elmo/blog/{f[:-3]}/', d))
    out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, d in urls:
        d = d or latest
        out.append(f'  <url><loc>{base}{u}</loc>' + (f'<lastmod>{d}</lastmod>' if d else '') + '</url>')
    out.append('</urlset>')
    return '\n'.join(out) + '\n'


def llms_txt(d, ix):
    """AI 검색용 소개 파일(llms.txt) — 링크 마스터에서 만듦."""
    L = ['# ELMO | Space Director', '',
         '> ELMO is a Space Director based in Seoul, Korea. He leads the interior design studio ELMO COMPANY (homes and personal studios, restaurants and cafés, offices, retail, fitness), is a Director at SCALE Architecture leading the facade-renovation platform SCALE BUILD, and runs BOMBATA (Italian laptop bags), RIA Menorca Korea (handmade Menorcan sandals), the dating app Yeonlink and works with the XR studio MYVRS.',
         '> ELMO는 서울에서 활동하는 Space Director입니다. 공간 디자인 회사 엘모컴퍼니를 이끌고, SCALE 건축 실장으로 외관 리모델링 플랫폼 스케일빌드를 맡으며, 봄바타·리아 메노르카·연링크·마이버스를 운영합니다.',
         '', 'Contact: m48a2c999@gmail.com · 서울 동작구 상도로 410, 2층', '']
    for g in d['groups']:
        L.append(f"## {g['en']} · {g['ko']}")
        for l in g['links']:
            L.append(f"- [{l['ko']} · {l['en']}]({l['url']})")
        L.append('')
    return '\n'.join(L)


def to_csv(d):
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator='\n')
    w.writerow(CSV_HEAD)
    for g in d['groups']:
        for l in g['links']:
            w.writerow([g['ko'], g['en'], l['id'], l['ko'], l['en'], l['short'], l['url']])
    return buf.getvalue()


def from_csv(d, path):
    """시트 표(CSV)를 읽어 groups를 다시 만든다. strips·위젯 설정은 그대로 둔다."""
    with open(path, encoding='utf-8-sig') as f:
        rows = list(csv.DictReader(f))
    groups, order = {}, []
    for r in rows:
        if not (r.get('id') or '').strip() or not (r.get('주소') or '').strip().startswith('http'):
            continue
        key = (r['그룹(한)'].strip(), r['그룹(영)'].strip())
        if key not in groups:
            groups[key] = []
            order.append(key)
        groups[key].append({'id': r['id'].strip(), 'ko': r['이름(한)'].strip(), 'en': r['설명(영)'].strip(),
                            'short': (r.get('짧은 이름') or r['이름(한)']).strip(), 'url': r['주소'].strip()})
    if not groups:
        sys.exit('CSV에 링크가 없습니다 — 아무것도 바꾸지 않았습니다.')
    d['groups'] = [{'ko': k[0], 'en': k[1], 'links': groups[k]} for k in order]
    ids = {l['id'] for g in d['groups'] for l in g['links']}
    missing = sorted({i for v in d['strips'].values() for i in v} | {g[0] for g in d['blogger_gadget']} | set(d['blogger_gadget_social']) | {n['id'] for n in d.get('switcher', {}).get('nodes', [])} | {d.get('switcher', {}).get('hub', {}).get('id', 'elmo')})
    missing = [i for i in missing if i not in ids]
    if missing:
        sys.exit('CSV에서 빠진 id가 있습니다(푸터에서 쓰는 중): ' + ', '.join(missing) + ' — 아무것도 바꾸지 않았습니다.')
    return d


def dump_like(old, c):
    m = re.search(r'\n( +)"', old)
    return json.dumps(c, ensure_ascii=False, indent=len(m.group(1)) if m else 1) + '\n'


def put_marked(text, key, inner):
    pat = re.compile(re.escape(M.format(k=key)) + r'.*?' + re.escape(E), re.S)
    if not pat.search(text):
        raise KeyError(key)
    return pat.sub(lambda _: M.format(k=key) + inner + E, text, count=1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default=os.path.dirname(HERE))
    ap.add_argument('--check', action='store_true')
    ap.add_argument('--from-csv')
    o = ap.parse_args()
    d = load()
    if o.from_csv:
        d = from_csv(d, o.from_csv)
    ix = index(d)
    for v in d['strips'].values():
        for i in v:
            if i not in ix:
                sys.exit(f'strips에 없는 id: {i}')
    R = lambda *p: os.path.join(o.root, *p)
    changes, rebuild = [], set()

    def edit(path, fn, label):
        if not os.path.exists(path):
            print(f'  - 건너뜀(없음): {path}')
            return
        old = open(path, encoding='utf-8').read()
        try:
            new = fn(old)
        except KeyError as k:
            print(f'  ! 표시(marker) 없음 {k}: {path}')
            return
        if new != old:
            changes.append(label)
            if not o.check:
                open(path, 'w', encoding='utf-8').write(new)

    def cfg(path, lead, key, label, repo):
        def fn(old):
            c = json.loads(old)
            c['footer'] = lead + strip(d, ix, key)
            return dump_like(old, c)
        before = len(changes)
        edit(path, fn, label)
        if len(changes) > before:
            rebuild.add(repo)

    G = R('m48a2c999-svg.github.io')
    edit(os.path.join(G, 'elmo', 'index.html'), lambda t: re.sub(r'const L=\[\n.*?\n\];', lambda _: js_list(d), t, count=1, flags=re.S), 'ELMO 페이지 링크 목록')
    edit(os.path.join(G, 'brands', 'index.html'), lambda t: put_marked(t, 'brands_footer', '운영 · ' + strip(d, ix, 'brands_footer', 'color:inherit')), '브랜드 모음 푸터')
    ec = os.path.join(G, 'elmo', 'blog', 'config.json')
    def elmo_cfg(old):
        c = json.loads(old)
        c['footer'] = 'ELMO | Space Director · <a href="/elmo/">소개 · About</a> · ' + strip(d, ix, 'elmo_blog_1') + '<br>' + strip(d, ix, 'elmo_blog_2')
        return dump_like(old, c)
    n = len(changes); edit(ec, elmo_cfg, 'ELMO 노트 푸터')
    if len(changes) > n: rebuild.add('m48a2c999-svg.github.io/elmo')

    B = R('bombata-kr-site')
    edit(os.path.join(B, 'index.html'), lambda t: put_marked(t, 'bombata_home', strip(d, ix, 'bombata_home')), '봄바타 홈 푸터')
    cfg(os.path.join(B, 'blog', 'config.json'), '엘모컴퍼니 · 봄바타 코리아 공식 수입원 · <a href="/policy.html">이용안내</a><br>', 'bombata_blog', '봄바타 저널 푸터', 'bombata-kr-site')
    Y = R('yeonlink-site')
    edit(os.path.join(Y, 'index.html'), lambda t: put_marked(t, 'yeonlink_home', strip(d, ix, 'yeonlink_home')), '연링크 홈 푸터')
    cfg(os.path.join(Y, 'blog', 'config.json'), 'ELMO COMPANY · 연링크 · <a href="/privacy.html">개인정보처리방침</a><br>', 'yeonlink_blog', '연링크 매거진 푸터', 'yeonlink-site')
    edit(os.path.join(R('ria-menorca-kr-site'), 'index.html'), lambda t: put_marked(t, 'ria_home', strip(d, ix, 'ria_home', 'color:inherit')), '리아 홈 푸터')

    gpath = os.path.join(G, 'data', 'blogger-gadget.html')
    edit(gpath if os.path.exists(gpath) else (open(gpath, 'w').close() or gpath), lambda t: gadget(d, ix), '구글 블로거 위젯 HTML (블로거 4곳에 다시 붙여 넣기 필요)')
    jpath = os.path.join(G, 'data', 'links-widget.js')
    edit(jpath if os.path.exists(jpath) else (open(jpath, 'w').close() or jpath), lambda t: widget_js(d, ix), '블로거 위젯 자동 갱신 스크립트')
    spath = os.path.join(G, 'data', 'elmo-switcher.js')
    edit(spath if os.path.exists(spath) else (open(spath, 'w').close() or spath), lambda t: switcher_js(d, ix), '오른쪽 브랜드 버튼(ELMO NETWORK)')
    # 버튼 넣기: 공개 홍보 페이지만 (결제·관리·인증·법적 페이지와 고객 제안서는 제외)
    import fnmatch
    include = {
        'm48a2c999-svg.github.io': ['elmo/index.html'],
        'bombata-kr-site': ['index.html', 'policy.html', 'bags/index.html', 'bags/*/index.html'],
        'yeonlink-site': ['index.html', 'en.html', '*/index.html', 'story/index.html'],
        'ria-menorca-kr-site': ['index.html'],
    }
    exclude = ('blog/', 'en/child-safety', 'en/delete-account', 'admin', 'verify', 'delete-account', 'success', 'fail')
    for repo, pats in include.items():
        base = R(repo)
        if not os.path.isdir(base):
            continue
        for dp, dn, fn in os.walk(base):
            if os.sep + '.git' in dp + os.sep and (os.sep + '.git' + os.sep) in (dp + os.sep):
                continue
            for f in fn:
                fp = os.path.join(dp, f)
                rel = os.path.relpath(fp, base).replace(os.sep, '/')
                if not any(fnmatch.fnmatch(rel, p) for p in pats) or any(x in rel for x in exclude):
                    continue
                if rel.count('/') > 2:
                    continue
                edit(fp, add_tag, f'버튼 넣기 {repo}/{rel}')
        for cfgp in (os.path.join(base, 'blog', 'config.json'), os.path.join(base, 'elmo', 'blog', 'config.json')):
            if os.path.exists(cfgp):
                def addh(old):
                    c = json.loads(old)
                    if 'elmo-switcher.js' in c.get('head_extra', ''):
                        return old
                    c['head_extra'] = c.get('head_extra', '') + SW_TAG
                    return dump_like(old, c)
                n0 = len(changes); edit(cfgp, addh, f'블로그에 버튼 {repo}')
                if len(changes) > n0: rebuild.add(repo + ('/elmo' if 'elmo' in cfgp.split(repo)[-1] else ''))
    for name, fn, label in (('sitemap.xml', lambda _: sitemap_xml(G), '사이트맵(ELMO 노트 글 포함)'), ('llms.txt', lambda _: llms_txt(d, ix), 'AI 검색용 llms.txt')):
        fp = os.path.join(G, name)
        edit(fp if os.path.exists(fp) else (open(fp, 'w').close() or fp), fn, label)
    cpath = os.path.join(G, 'data', 'links.csv')
    edit(cpath if os.path.exists(cpath) else (open(cpath, 'w').close() or cpath), lambda t: to_csv(d), '링크 표 CSV')
    if o.from_csv and not o.check:
        with open(J, 'w', encoding='utf-8') as f:
            json.dump(d, f, ensure_ascii=False, indent=2)
            f.write('\n')

    print(('바뀔 곳' if o.check else '바뀐 곳') + f' {len(changes)}개')
    for c in changes:
        print('  -', c)
    if rebuild:
        print('블로그 다시 만들기 필요: ' + ', '.join(sorted(rebuild)) + ' (저장소에서 python3 tools/blog_build.py)')


if __name__ == '__main__':
    main()
