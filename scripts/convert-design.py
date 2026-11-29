"""Convert the design's .dc.html artboards into React screens.

usage: python3 -I convert.py <design project dir> <app src dir>
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

SRC = Path(sys.argv[1])
OUT = Path(sys.argv[2])
SCREENS = OUT / 'screens'

BOOL_ATTRS = {'defaultChecked', 'disabled', 'readOnly', 'hidden', 'open', 'autoFocus', 'multiple', 'required', 'selected'}
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
INLINE = {'a', 'span', 'b', 'i', 'em', 'strong', 'small', 'img', 'input', 'label', 'button', 'code', 'svg', 'u', 's', 'sup', 'sub', 'br', 'mark', 'kbd'}
ATTR_MAP = {
    'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'readonly': 'readOnly',
    'maxlength': 'maxLength', 'colspan': 'colSpan', 'rowspan': 'rowSpan', 'autocomplete': 'autoComplete',
    'inputmode': 'inputMode', 'spellcheck': 'spellCheck', 'autofocus': 'autoFocus', 'srcset': 'srcSet',
    'crossorigin': 'crossOrigin', 'enterkeyhint': 'enterKeyHint', 'xlink:href': 'xlinkHref',
    'xmlns:xlink': 'xmlnsXlink', 'xml:space': 'xmlSpace', 'checked': 'defaultChecked',
    'datetime': 'dateTime', 'novalidate': 'noValidate',
    # SVG attributes are case-sensitive; the HTML parser lowercases them.
    'viewbox': 'viewBox', 'preserveaspectratio': 'preserveAspectRatio', 'gradientunits': 'gradientUnits',
    'gradienttransform': 'gradientTransform', 'patternunits': 'patternUnits', 'stddeviation': 'stdDeviation',
    'markerwidth': 'markerWidth', 'markerheight': 'markerHeight', 'refx': 'refX', 'refy': 'refY',
    'textlength': 'textLength', 'lengthadjust': 'lengthAdjust', 'pathlength': 'pathLength',
    'patterntransform': 'patternTransform', 'clippathunits': 'clipPathUnits', 'markerunits': 'markerUnits',
}

# Hex colours that are design tokens (see src/styles/tokens.css).
TOKENS = {
    '#1B1B18': 'ink', '#2A2A26': 'ink-2', '#2E2E2A': 'ink-3', '#6A6A64': 'muted', '#55554F': 'muted-2',
    '#9A9A94': 'faint', '#8A8A84': 'faint-2', '#ECECE8': 'paper', '#D4D4CE': 'dot', '#F2F2EE': 'surface-2',
    '#F4F4F0': 'surface-3', '#EFEFEA': 'hairline', '#E2E2DC': 'border', '#DADAD4': 'line', '#CFCFC9': 'stone',
    '#BDBDB7': 'stone-2', '#BDBDB5': 'stone-3', '#DDF35B': 'lime', '#A9C02A': 'lime-deep', '#F3FAD2': 'lime-wash',
    '#4A5410': 'lime-ink', '#6F7D45': 'olive', '#E9DFC8': 'sand', '#C9B08F': 'tan', '#8FA3A0': 'sage',
    '#B7C59A': 'moss', '#8A3200': 'hook-ink', '#FFE3D1': 'hook-bg', '#1D3FA8': 'must-ink', '#DCE5FF': 'must-bg',
    '#6B5200': 'highlight-ink', '#FFF1B8': 'highlight-bg',
}
FONT_VARS = [
    (re.compile(r"'Anuphan',\s*sans-serif"), 'var(--font-sans)'),
    (re.compile(r"'IBM Plex Mono',\s*monospace"), 'var(--font-mono)'),
    (re.compile(r"'Pinyon Script',\s*cursive"), 'var(--font-script)'),
]


def tokenize_value(v: str) -> str:
    v = re.sub(r'#[0-9A-Fa-f]{6}\b', lambda m: f'var(--{TOKENS[m.group(0).upper()]})' if m.group(0).upper() in TOKENS else m.group(0), v)
    for rx, rep in FONT_VARS:
        v = rx.sub(rep, v)
    return v


def camel(name: str) -> str:
    return re.sub(r'-([a-z])', lambda m: m.group(1).upper(), name)


def split_top(s: str, sep: str):
    out, depth, quote, cur = [], 0, None, ''
    for ch in s:
        if quote:
            cur += ch
            if ch == quote:
                quote = None
            continue
        if ch in '"\'':
            quote = ch
        elif ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
        if ch == sep and depth == 0:
            out.append(cur)
            cur = ''
        else:
            cur += ch
    out.append(cur)
    return [x for x in (o.strip() for o in out) if x]


def parse_style(s: str) -> dict:
    d = {}
    for decl in split_top(s, ';'):
        if ':' not in decl:
            continue
        k, v = decl.split(':', 1)
        d[k.strip().lower()] = v.strip()
    return d


def style_obj(d: dict) -> str:
    items = []
    for k, v in d.items():
        key = json.dumps(k) if k.startswith('--') else camel(k)
        items.append(f'{key}: {json.dumps(tokenize_value(v), ensure_ascii=False)}')
    return '{{ ' + ', '.join(items) + ' }}'


class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.parent, self.children = tag, dict(attrs), parent, []


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root', [])
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def find(node, pred):
    for c in node.children:
        if isinstance(c, Node):
            if pred(c):
                return c
            r = find(c, pred)
            if r:
                return r
    return None


def elems(node):
    return [c for c in node.children if isinstance(c, Node)]


def text_of(node):
    return ''.join(c if isinstance(c, str) else text_of(c) for c in node.children)


class Emitter:
    def __init__(self, sid):
        self.sid = sid
        self.uses = set()
        self.images = {}
        self.classes = set()

    def link_target(self, href):
        m = re.fullmatch(r'([A-Za-z0-9_]+)\.dc\.html', href or '')
        return m.group(1) if m else None

    def attrs(self, node, skip=()):
        out = []
        tag = node.tag
        for k, v in node.attrs.items():
            if k in skip:
                continue
            if k == 'style':
                if v and v.strip():
                    out.append(f'style={style_obj(parse_style(v))}')
                continue
            if k == 'class':
                self.classes.update(v.split())
            if tag == 'input' and k == 'value':
                k = 'defaultValue'
            name = ATTR_MAP.get(k, k)
            if not (name.startswith('aria-') or name.startswith('data-')) and '-' in name:
                name = camel(name)
            if v is None or (name in BOOL_ATTRS and v in ('', k)):
                out.append(name)
            elif re.fullmatch(r'aria-value(now|min|max)', name) and re.fullmatch(r'-?\d+(\.\d+)?', v):
                out.append(f'{name}={{{v}}}')
            else:
                out.append(f'{name}={json.dumps(v, ensure_ascii=False)}')
        return ' '.join(out)

    def tab_bar(self, nav):
        tabs = [t for t in elems(nav) if t.tag == 'a']
        ids = ['home', 'studio', 'insight', 'profile']
        props = []
        for tid, t in zip(ids, tabs):
            st = parse_style(t.attrs.get('style') or '')
            ic = find(t, lambda n: 'ic' in (n.attrs.get('class') or '').split())
            icst = parse_style((ic.attrs.get('style') if ic else '') or '')
            if st.get('font-weight') == '700':
                props.append(f'active="{tid}"')
            if tid == 'home' and self.link_target(t.attrs.get('href')) != 'HomeMain':
                props.append(f'homeScreen="{self.link_target(t.attrs.get("href"))}"')
            if st.get('opacity'):
                props.append('insightLocked')
            if 'box-shadow' in icst:
                props.append(f'highlight="{tid}"')
        self.uses.add('TabBar')
        return '<TabBar ' + ' '.join(props) + ' />'

    def is_tab_nav(self, n):
        return n.tag == 'nav' and sum(1 for c in elems(n) if 'tab' in (c.attrs.get('class') or '').split()) == 4

    def children(self, node):
        parts = []
        kids = node.children
        for i, c in enumerate(kids):
            if isinstance(c, Node):
                parts.append(self.node(c))
                continue
            if not c.strip():
                if '\n' in c or c == '':
                    prev = kids[i - 1] if i > 0 else None
                    nxt = kids[i + 1] if i + 1 < len(kids) else None
                    def inl(x):
                        return isinstance(x, str) or (isinstance(x, Node) and x.tag in INLINE)
                    if prev is not None and nxt is not None and inl(prev) and inl(nxt) and node.tag not in ('svg', 'g', 'tr', 'table', 'tbody', 'thead', 'ul', 'ol', 'nav'):
                        parts.append('{" "}')
                    continue
                parts.append('{" "}')
                continue
            t = re.sub(r'\s+', ' ', c)
            if t != t.strip() or re.search(r'[{}<>]', t):
                parts.append('{' + json.dumps(t, ensure_ascii=False) + '}')
            else:
                parts.append(t)
        return ''.join(parts)

    def node(self, n):
        cls = (n.attrs.get('class') or '').split()
        if self.is_tab_nav(n):
            return self.tab_bar(n)
        if 'cb' in cls and n.tag in ('a', 'button') and n.attrs.get('aria-label'):
            self.uses.add('IconButton')
            rest = [c for c in cls if c != 'cb']
            props = [f'label={json.dumps(n.attrs["aria-label"], ensure_ascii=False)}']
            target = self.link_target(n.attrs.get('href'))
            if target:
                props.append(f'to={{screenPath("{target}")}}')
                self.uses.add('screenPath')
            if rest:
                props.append(f'className="{" ".join(rest)}"')
                self.classes.update(rest)
            st = parse_style(n.attrs.get('style') or '')
            st.pop('text-decoration', None)
            if st:
                props.append(f'style={style_obj(st)}')
            return f'<IconButton {" ".join(props)}>{self.children(n)}</IconButton>'
        if n.tag == 'a':
            href = n.attrs.get('href')
            target = self.link_target(href)
            if target:
                self.uses.update({'Link', 'screenPath'})
                a = self.attrs(n, skip=('href',))
                return f'<Link to={{screenPath("{target}")}} {a}>{self.children(n)}</Link>'
            if href == '#':
                self.uses.add('PlaceholderLink')
                a = self.attrs(n, skip=('href',))
                return f'<PlaceholderLink {a}>{self.children(n)}</PlaceholderLink>'
        if n.tag == 'img' and (n.attrs.get('src') or '').startswith('/_blob/'):
            var = f'{self.sid[0].lower()}{self.sid[1:]}Image'
            self.images[var] = f'../assets/onboarding-b/{self.sid}.png'
            a = self.attrs(n, skip=('src',))
            return f'<img src={{{var}}} {a} />'
        a = self.attrs(n)
        open_ = f'<{n.tag}{" " + a if a else ""}'
        inner = self.children(n)
        if n.tag in VOID or not inner:
            return open_ + ' />'
        return f'{open_}>{inner}</{n.tag}>'

    def root(self, n, height, width):
        cls = (n.attrs.get('class') or '').split()
        st = parse_style(n.attrs.get('style') or '')
        for k in ('width', 'height', 'position', 'overflow'):
            st.pop(k, None)
        if st.get('font-family', '').startswith("'Anuphan'"):
            st.pop('font-family')
        if st.get('color', '').upper() == '#1B1B18':
            st.pop('color')
        bg = 'none'
        if 'scr' in cls:
            cls.remove('scr')
            bg = 'dots'
        img = st.get('background-image', '')
        if 'radial-gradient' in img and st.get('background-color', '').upper() == '#ECECE8':
            bg = 'dots-strong' if '#CFCFC9' in img.upper() else 'dots'
            for k in ('background-image', 'background-color', 'background-size'):
                st.pop(k, None)
        elif st.get('background', '').upper() == '#ECECE8':
            bg = 'paper'
            st.pop('background')
        props = [f'id="{self.sid}"', f'height={{{height}}}']
        if width != 390:
            props.append(f'width={{{width}}}')
        if bg != 'dots':
            props.append(f'background="{bg}"')
        if cls:
            props.append(f'className="{" ".join(cls)}"')
            self.classes.update(cls)
        if st:
            props.append(f'style={style_obj(st)}')
        for k, v in n.attrs.items():
            if k not in ('class', 'style'):
                raise SystemExit(f'{self.sid}: unexpected root attribute {k}')
        return f'<Screen {" ".join(props)}>{self.children(n)}</Screen>'


def scope_css(sid, css, used_classes):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out = []
    for sel, body in re.findall(r'([^{}]+)\{([^}]*)\}', css):
        sel = sel.strip()
        if sel in ('body', '*', '.scr'):
            continue
        kept = []
        for s in split_top(sel, ','):
            names = set(re.findall(r'\.([A-Za-z_][\w-]*)', s))
            if names - used_classes:
                continue  # targets a class this screen no longer renders
            kept.append(f':where(.s-{sid}) {s}')
        if not kept:
            continue
        decls = ';\n'.join(f'  {k}: {tokenize_value(v)}' for k, v in parse_style(body).items())
        out.append(',\n'.join(kept) + ' {\n' + decls + ';\n}')
    return '\n\n'.join(out) + '\n'


def convert(sid, meta):
    html = (SRC / f'{sid}.dc.html').read_text()
    tree = Tree()
    tree.feed(html)
    xdc = find(tree.root, lambda n: n.tag == 'x-dc')
    helmet = find(xdc, lambda n: n.tag == 'helmet')
    style = find(helmet, lambda n: n.tag == 'style') if helmet else None
    root = [c for c in elems(xdc) if c.tag != 'helmet']
    assert len(root) == 1, sid
    em = Emitter(sid)
    body = em.root(root[0], meta['h'], meta['w'])
    css = scope_css(sid, text_of(style) if style else '', em.classes)

    imports = []
    if 'Link' in em.uses:
        imports.append("import { Link } from 'react-router-dom';")
    if 'IconButton' in em.uses:
        imports.append("import { IconButton } from '../components/IconButton';")
    if 'PlaceholderLink' in em.uses:
        imports.append("import { PlaceholderLink } from '../components/PlaceholderLink';")
    imports.append("import { Screen } from '../components/Screen';")
    if 'TabBar' in em.uses:
        imports.append("import { TabBar } from '../components/TabBar';")
    if 'screenPath' in em.uses:
        imports.append("import { screenPath } from './paths';")
    for var, path in em.images.items():
        imports.append(f"import {var} from '{path}';")
    has_css = bool(css.strip())
    if has_css:
        imports.append(f"import './{sid}.css';")
    title = meta['title'].replace('*/', '')
    tsx = '\n'.join(imports) + f'\n\n/** {title} */\nexport default function {sid}() {{\n  return (\n{body}\n  );\n}}\n'
    (SCREENS / f'{sid}.tsx').write_text(tsx)
    if has_css:
        (SCREENS / f'{sid}.css').write_text(css)


def main():
    canvas = json.loads((SRC / 'canvas.json').read_text())
    titles = [n for n in canvas['notes'].values() if n.get('page') == 'app' and n.get('kind') == 'title1']
    boards = {k[:-8]: v for k, v in canvas['boards'].items() if v.get('page') == 'app'}
    sections = {}
    for sid, b in boards.items():
        cands = [t for t in titles if t['y'] <= b['y'] and t['x'] <= b['x']]
        t = max(cands, key=lambda t: (t['y'], t['x']))
        sections.setdefault(t['text'], {'title': t['text'], 'y': t['y'], 'x': t['x'], 'screens': []})['screens'].append((b['y'], b['x'], sid))
        convert(sid, b)
    out = []
    for s in sorted(sections.values(), key=lambda s: (s['y'], s['x'])):
        items = []
        for _, _, sid in sorted(s['screens']):
            b = boards[sid]
            code, _, name = b['title'].partition(' · ')
            items.append({'id': sid, 'code': code.strip(), 'name': name.strip() or b['title'], 'width': b['w'], 'height': b['h']})
        out.append({'title': s['title'], 'screens': items})
    data = json.dumps(out, ensure_ascii=False, indent=2)
    (SCREENS / 'catalog.ts').write_text(
        "// Screens grouped by the design's sections, in the order users meet them.\n"
        "// Generated from the design's canvas index.\n\n"
        "export interface ScreenInfo {\n  id: string;\n  code: string;\n  name: string;\n  width: number;\n  height: number;\n}\n\n"
        "export interface ScreenSection {\n  title: string;\n  screens: ScreenInfo[];\n}\n\n"
        f"export const sections: ScreenSection[] = {data};\n\n"
        "export const allScreens: ScreenInfo[] = sections.flatMap((s) => s.screens);\n"
    )
    print('converted', len(boards))


main()
