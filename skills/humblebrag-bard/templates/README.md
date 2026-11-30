# BARD's document templates

`build.py` turns a JSON spec into a PDF, an HTML copy and a plain-text copy (for pasting into forms). It needs Python 3 with `playwright` (Chromium) and, optionally, `pypdf` to count pages. In a Claude session these are usually installed already; if not: `pip install playwright pypdf` then `playwright install chromium`.

```
python3 build.py cv     cv.json     out/cv.pdf     --theme theme.json
python3 build.py letter letter.json out/letter.pdf --theme theme.json --cv cv.json
python3 build.py both   letter.json out/application.pdf --cv cv.json --theme theme.json
```

`letter` takes its header (name, headline, contact) from `--cv` unless the letter spec has its own. `both` makes one PDF: the letter, then the CV.

## cv.json

See `example-cv.json`. Fields:

- `lang`: the document's language tag (`en-GB`, `en-US`, `en-AU`, `fr`, …).
- `name`, `headline` (the titles they're targeting), `location`.
- `contact`: a list of `{label, href?}`.
- `summary`: two to four sentences.
- `highlights` (optional): up to three `{title, text}` cards, e.g. how they work.
- `experience`: a list of `{title, employer, place?, dates, earlier?, lines: [...]}`, most recent first. `earlier` notes earlier titles at the same employer.
- `skills`: a list of `{label, items}`, where `items` is a comma-separated string.
- `education`: a list of `{what, detail?, dates}`.
- `extras`: a list of `{label, text}` (work rights, languages, certifications, volunteering).
- `headings` (optional): override section names, e.g. `{"experience": "Work history"}` or translations.

## letter.json

See `example-letter.json`: `{paras: [...], highlights?: [...], after?: [...], signoff?: "Kind regards," | false, sign_name?}`. Paragraphs may use `**bold**` and `[label](https://...)`.

## theme.json

See `example-theme.json`: `{colours: ["#hex", ... up to six, in order], font?, heading_font?, background?, ink?, muted?, line?}`. `font_name` plus `font_files: [{path, weight}]` embeds a font from local files (download open-licensed fonts such as Google Fonts first). `background` is the paper colour (from Branding's Light background); keep `ink` dark enough to read on it. The first colour is the accent (employer names); all of them make the stripe and card edges. Take them from the Profile's `look` section. Use fonts the machine has, or a common stack; check the PDF to see what actually rendered.
