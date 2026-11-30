#!/usr/bin/env python3
"""BARD's document builder: a CV or cover letter as a PDF (plus HTML and plain text) from a JSON spec.

Usage:
  python3 build.py cv     <cv.json>     <out.pdf> [--theme theme.json]
  python3 build.py letter <letter.json> <out.pdf> [--theme theme.json] [--cv cv.json]
  python3 build.py both   <letter.json> <out.pdf> --cv cv.json [--theme theme.json]   (letter, then CV, one PDF)

Writes <out>.pdf, <out>.html and <out>.txt (plain text for pasting into forms).
See README.md beside this file for the JSON shapes. Inline text may use **bold** and [label](https://...).
"""
import html, json, pathlib, re, shutil, sys

HERE = pathlib.Path(__file__).resolve().parent
DEFAULT_THEME = {
    "colours": ["#3b82f6", "#8b5cf6"],
    "ink": "#1c1a28",
    "muted": "#5e5b70",
    "line": "#e3e2ec",
    "font": "'Inter', 'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif",
    "heading_font": "",
    "background": "#ffffff",
}
HEADINGS = {"summary": "Summary", "experience": "Experience", "skills": "Skills", "education": "Education", "extras": "Other"}


def esc(s):
    return html.escape(str(s or ""), quote=True)


def inline(s):
    """Escape, then allow **bold** and [label](https://...) links."""
    out = esc(s)
    out = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", out)
    out = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", lambda m: f'<a href="{m.group(2)}">{m.group(1)}</a>', out)
    return out


def plain(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", str(s or ""))
    return re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r"\1 (\2)", s)


def gradient(colours):
    cs = [c for c in colours if re.fullmatch(r"#[0-9a-fA-F]{6}", c or "")] or DEFAULT_THEME["colours"]
    if len(cs) == 1:
        cs = cs * 2
    return "linear-gradient(90deg, " + ", ".join(cs) + ")"


def css(theme):
    t = {**DEFAULT_THEME, **(theme or {})}
    accent = (t.get("colours") or DEFAULT_THEME["colours"])[0]
    hfont = t.get("heading_font") or t["font"]
    faces = "".join(
        f'@font-face {{{{ font-family: "{t.get("font_name") or ""}"; src: url("{pathlib.Path(f["path"]).resolve().as_uri()}"); font-weight: {int(f.get("weight", 400))}; }}}}\n'
        for f in t.get("font_files", []) if f.get("path") and t.get("font_name"))
    return faces.replace("{{", "{").replace("}}", "}") + f"""
@page {{ size: A4; margin: 14mm; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
:root {{ --ink: {t['ink']}; --muted: {t['muted']}; --line: {t['line']}; --accent: {accent}; --stripe: {gradient(t.get('colours', []))}; }}
* {{ box-sizing: border-box; }}
html, body {{ background: {t['background']}; }}
body {{ margin: 0; font-family: {t['font']}; color: var(--ink); font-size: 10.5pt; line-height: 1.45; }}
a {{ color: inherit; text-decoration: none; }}
.doc {{ display: grid; gap: 9px; }}
.stripe {{ height: 7px; border-radius: 999px; background: var(--stripe); }}
.head {{ display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }}
h1 {{ margin: 0; font-family: {hfont}; font-size: 25pt; line-height: 1; font-weight: 800; letter-spacing: -0.01em; }}
.role {{ margin: 5px 0 0; color: var(--muted); font-weight: 600; }}
.role + .role {{ margin-top: 1px; font-weight: 500; }}
.contact {{ list-style: none; margin: 0; padding: 0; text-align: right; font-size: 9.5pt; font-weight: 600; display: grid; gap: 1px; }}
h2 {{ margin: 6px 0 0; font-family: {hfont}; font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid var(--line); padding-bottom: 2px; }}
p {{ margin: 0; }}
.cards {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }}
.card {{ position: relative; overflow: hidden; border: 1px solid var(--line); border-radius: 9px; padding: 11px 11px 9px; font-size: 9.5pt; display: grid; gap: 2px; align-content: start; break-inside: avoid; }}
.card::before {{ content: ""; position: absolute; inset: 0 0 auto 0; height: 4px; background: var(--stripe); }}
.card b {{ font-size: 10.5pt; }}
.job {{ padding-block: 2px; break-inside: auto; }}
.job-head {{ display: grid; grid-template-columns: 1fr auto; column-gap: 12px; align-items: baseline; break-after: avoid; }}
.job-head h3 {{ margin: 0; font-size: 10.5pt; }}
.employer {{ grid-column: 1; font-weight: 650; font-size: 9.5pt; color: var(--accent); }}
.dates {{ grid-column: 2; grid-row: 1; color: var(--muted); font-size: 9.5pt; white-space: nowrap; }}
.earlier {{ font-weight: 500; color: var(--muted); font-size: 9.5pt; }}
ul.lines {{ margin: 3px 0 0; padding-left: 1.1em; display: grid; gap: 2px; font-size: 9.5pt; }}
ul.lines li {{ break-inside: avoid; }}
ul.lines li::marker {{ color: var(--muted); }}
.skill {{ margin: 0; color: var(--muted); font-size: 9.5pt; padding-left: 1.2em; text-indent: -1.2em; }}
.skill b {{ color: var(--ink); }}
.edu {{ display: flex; justify-content: space-between; gap: 12px; color: var(--muted); font-size: 9.5pt; }}
.edu b {{ color: var(--ink); }}
.group {{ display: grid; gap: 2px; }}
.letter {{ display: grid; gap: 10px; margin-top: 6px; font-size: 10.5pt; }}
"""


def header(spec):
    roles = "".join(f'<p class="role">{esc(x)}</p>' for x in [spec.get("headline"), spec.get("location")] if x)
    contact = "".join(
        f'<li><a href="{esc(c["href"])}">{esc(c.get("label") or c["href"])}</a></li>' if c.get("href") else f'<li>{esc(c.get("label"))}</li>'
        for c in spec.get("contact", []))
    return f'''<span class="stripe"></span>
<header class="head"><div><h1>{esc(spec.get("name"))}</h1>{roles}</div><ul class="contact">{contact}</ul></header>'''


def cards(items):
    if not items:
        return ""
    return '<div class="cards">' + "".join(f'<div class="card"><b>{esc(c.get("title"))}</b><span>{inline(c.get("text"))}</span></div>' for c in items) + "</div>"


def cv_body(spec):
    h = {**HEADINGS, **spec.get("headings", {})}
    parts = [header(spec)]
    if spec.get("summary"):
        parts.append(f'<h2>{esc(h["summary"])}</h2><p>{inline(spec["summary"])}</p>')
    parts.append(cards(spec.get("highlights")))
    if spec.get("experience"):
        parts.append(f'<h2>{esc(h["experience"])}</h2>')
        for j in spec["experience"]:
            earlier = f' <span class="earlier">({esc(j["earlier"])})</span>' if j.get("earlier") else ""
            lines = "".join(f"<li>{inline(x)}</li>" for x in j.get("lines", []))
            employer = " · ".join(x for x in [j.get("employer"), j.get("place")] if x)
            parts.append(f'''<section class="job"><header class="job-head"><h3>{esc(j.get("title"))}{earlier}</h3>
<span class="dates">{esc(j.get("dates"))}</span><span class="employer">{esc(employer)}</span></header>
<ul class="lines">{lines}</ul></section>''')
    if spec.get("skills"):
        parts.append(f'<h2>{esc(h["skills"])}</h2><div class="group">' + "".join(f'<p class="skill"><b>{esc(s.get("label"))}:</b> {inline(s.get("items"))}</p>' for s in spec["skills"]) + "</div>")
    if spec.get("education"):
        parts.append(f'<h2>{esc(h["education"])}</h2><div class="group">' + "".join(
            f'<p class="edu"><span><b>{esc(e.get("what"))}</b>{" · " + esc(e["detail"]) if e.get("detail") else ""}</span><span>{esc(e.get("dates"))}</span></p>'
            for e in spec["education"]) + "</div>")
    if spec.get("extras"):
        parts.append(f'<h2>{esc(h["extras"])}</h2><div class="group">' + "".join(f'<p class="skill"><b>{esc(x.get("label"))}:</b> {inline(x.get("text"))}</p>' for x in spec["extras"]) + "</div>")
    return "\n".join(p for p in parts if p)


def letter_body(spec, cv=None):
    head_spec = {**(cv or {}), **{k: v for k, v in spec.items() if k in ("name", "headline", "location", "contact") and v}}
    paras = "".join(f"<p>{inline(p)}</p>" for p in spec.get("paras", []))
    after = "".join(f"<p>{inline(p)}</p>" for p in spec.get("after", []))
    sign = ""
    if spec.get("signoff") is not False:
        sign = f'<p>{esc(spec.get("signoff") or "Kind regards,")}<br><b>{esc(spec.get("sign_name") or head_spec.get("name"))}</b></p>'
    return header(head_spec) + f'<div class="letter">{paras}{cards(spec.get("highlights"))}{after}{sign}</div>'


def page(body, theme, lang="en", title=""):
    return f'<!doctype html><html lang="{esc(lang)}"><head><meta charset="utf-8"><title>{esc(title)}</title><style>{css(theme)}</style></head><body><article class="doc">{body}</article></body></html>'


def cv_text(spec):
    h = {**HEADINGS, **spec.get("headings", {})}
    out = [spec.get("name", ""), " · ".join(x for x in [spec.get("headline"), spec.get("location")] if x),
           " · ".join(c.get("label") or c.get("href", "") for c in spec.get("contact", [])), ""]
    if spec.get("summary"):
        out += [h["summary"].upper(), plain(spec["summary"]), ""]
    for c in spec.get("highlights", []):
        out.append(f'{c.get("title")}: {plain(c.get("text"))}')
    if spec.get("highlights"):
        out.append("")
    if spec.get("experience"):
        out.append(h["experience"].upper())
        for j in spec["experience"]:
            out.append(f'{j.get("title")}, {j.get("employer")}' + (f' ({j["earlier"]})' if j.get("earlier") else "") + f'  {j.get("dates", "")}')
            out += [f"- {plain(x)}" for x in j.get("lines", [])]
            out.append("")
    if spec.get("skills"):
        out.append(h["skills"].upper())
        out += [f'{s.get("label")}: {plain(s.get("items"))}' for s in spec["skills"]] + [""]
    if spec.get("education"):
        out.append(h["education"].upper())
        out += [f'{e.get("what")}' + (f', {e["detail"]}' if e.get("detail") else "") + f'  {e.get("dates", "")}' for e in spec["education"]] + [""]
    for x in spec.get("extras", []):
        out.append(f'{x.get("label")}: {plain(x.get("text"))}')
    return "\n".join(out).strip() + "\n"


def letter_text(spec, cv=None):
    name = spec.get("sign_name") or spec.get("name") or (cv or {}).get("name", "")
    out = [plain(p) for p in spec.get("paras", [])]
    out += [f'- {c.get("title")}: {plain(c.get("text"))}' for c in spec.get("highlights", [])]
    out += [plain(p) for p in spec.get("after", [])]
    if spec.get("signoff") is not False:
        out.append(f'{spec.get("signoff") or "Kind regards,"}\n{name}')
    return "\n\n".join(out) + "\n"


def browser_path():
    for name in ("chromium", "chromium-browser", "google-chrome", "google-chrome-stable"):
        p = shutil.which(name)
        if p:
            return p
    return None


def to_pdf(html_path, pdf_path):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        try:
            b = p.chromium.launch()
        except Exception:
            exe = browser_path()
            if not exe:
                raise
            b = p.chromium.launch(executable_path=exe)
        pg = b.new_page()
        pg.goto(pathlib.Path(html_path).resolve().as_uri())
        pg.wait_for_load_state("networkidle")
        pg.emulate_media(media="print")
        pg.pdf(path=str(pdf_path), format="A4", print_background=True, prefer_css_page_size=True)
        b.close()


def pages(pdf_path):
    try:
        from pypdf import PdfReader
        return len(PdfReader(str(pdf_path)).pages)
    except Exception:
        return None


def main(argv):
    if len(argv) < 4 or argv[1] not in ("cv", "letter", "both"):
        print(__doc__)
        return 2
    kind, src, out = argv[1], pathlib.Path(argv[2]), pathlib.Path(argv[3])
    opts = {argv[i]: argv[i + 1] for i in range(4, len(argv) - 1) if argv[i].startswith("--")}
    theme = json.loads(pathlib.Path(opts["--theme"]).read_text()) if "--theme" in opts else {}
    cv = json.loads(pathlib.Path(opts["--cv"]).read_text()) if "--cv" in opts else None
    spec = json.loads(src.read_text())
    lang = spec.get("lang") or (cv or {}).get("lang") or "en"
    out.parent.mkdir(parents=True, exist_ok=True)
    if kind == "cv":
        body, text, title = cv_body(spec), cv_text(spec), f'{spec.get("name", "")} CV'
    elif kind == "letter":
        body, text, title = letter_body(spec, cv), letter_text(spec, cv), f'{spec.get("name") or (cv or {}).get("name", "")} cover letter'
    else:
        if not cv:
            print("both needs --cv cv.json")
            return 2
        body = letter_body(spec, cv) + '<div style="break-before: page"></div>' + cv_body(cv)
        text, title = letter_text(spec, cv) + "\n\n" + cv_text(cv), f'{cv.get("name", "")} application'
    html_path, txt_path = out.with_suffix(".html"), out.with_suffix(".txt")
    html_path.write_text(page(body, theme, lang, title), encoding="utf-8")
    txt_path.write_text(text, encoding="utf-8")
    to_pdf(html_path, out)
    print(json.dumps({"pdf": str(out), "html": str(html_path), "txt": str(txt_path), "pages": pages(out)}))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
