# HUMBLEBRAG

*Helps Unassuming, Modest Builders Lay out Experience, Brilliantly Reaching And Getting hired.*

A set of Claude skills for running a job search with a champion in your corner. It interviews you about your career, keeps your stories in a library, writes applications from them in your voice, finds and tracks roles, and coaches you through interviews.

**New here? Read [HOW-TO.md](HOW-TO.md).** To share it with someone, send them `dist/humblebrag-bundle.zip` and have them drop it into a Claude chat.

## How it fits together

```
HUMBLEBRAG ──► LORE ──► BARD ──► SCOUT ──► CHAMP
 setup,        stories   CVs,     find,     fit, pitch,
 next step     (STAR)    letters  track,    interview prep
                                  apply
      └──────────── all read and write one HUMBLEBRAG HQ ────────────┘
           Jobs · Stories · Profile · Huddle (a private Dashboard artifact)
```

- **Stories are the core.** Every document and answer is built from the person's own stories.
- **Champion, accurately.** Helpers push people to own their work and reach for stretch roles, and never invent anything. See [shared/principles.md](shared/principles.md).
- **Theirs, and portable.** Skills hold nothing personal; everything lives in the person's own HQ. No job market is assumed: setup asks.
- **Personal rules in a layer of their own.** Anything that changes how the crew works for one person goes in a small personal skill that sits on top of the crew (HUMBLEBRAG helps them make it from `skills/humblebrag/templates/personal-layer/`), never in the crew's skills. So installing a new version of HUMBLEBRAG never wipes out their personalisation.

## Repo layout

| Path | What |
| --- | --- |
| `skills/humblebrag/` | Front door and setup. `templates/hq/` holds the HQ page and its starting data. |
| `skills/humblebrag-lore/` | LORE, with the story prompt bank and voice and confidence notes. |
| `skills/humblebrag-bard/` | BARD, with writing guidance and `templates/build.py` (CV and letter PDFs from JSON). |
| `skills/humblebrag-scout/` | SCOUT, with finding, mail and form-filling guidance. |
| `skills/humblebrag-champ/` | CHAMP, with fit scoring and interview prep. |
| `shared/` | `principles.md` and `hq.md`: copied into every skill when packaged. Edit them here. |
| `tools/package.py` | Builds one uploadable ZIP per skill into `dist/`. |

## Build

```
python3 tools/package.py
```

Then upload each ZIP in `dist/` in Claude: Settings → Capabilities → Skills (or, in newer layouts, Customize → Skills → + → Create skill → Upload a skill).

## Try the document builder

```
cd skills/humblebrag-bard/templates
python3 build.py both example-letter.json /tmp/out/application.pdf --cv example-cv.json --theme example-theme.json
```

Needs Python 3 and Playwright with Chromium.

## Status

Early: being piloted with a few friends before a public release. Licence: MIT (see [LICENSE](LICENSE)).
