#!/usr/bin/env python3
"""Get HUMBLEBRAG ready to share: copy the shared guides into every skill, check the plugin, build dist/.

The repo is the plugin: people who add it get these files as they are. Each skill can only count on
its own folder, so shared/*.md is copied into <skill>/references/ and the copies are committed.
Edit the guides in shared/, never the copies, then run this.

Usage:
  python3 tools/package.py           copy the guides, check everything, rebuild dist/
  python3 tools/package.py --check   check only; change nothing, and fail if a copy is out of date
"""
import json, pathlib, re, shutil, sys, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
SHARED = ROOT / "shared"
DIST = ROOT / "dist"
SKIP = {".DS_Store", "__pycache__"}
PLUGIN_PARTS = (".claude-plugin", "skills", "shared", "docs", "README.md", "HOW-TO.md", "PRIVACY.md", "LICENSE")


def skills():
    return sorted(p for p in SKILLS.iterdir() if (p / "SKILL.md").exists())


def files(path):
    found = [path] if path.is_file() else sorted(path.rglob("*"))
    return [f for f in found if f.is_file() and not (set(f.relative_to(ROOT).parts) & SKIP)]


def check_skill(skill):
    extra = [f for f in skill.rglob("*") if f.name.lower() == "skill.md" and f != skill / "SKILL.md"]
    if extra:
        sys.exit(f"{skill.name}: only one SKILL.md allowed per skill (uploads reject the zip). Rename: " + ", ".join(str(f.relative_to(skill)) for f in extra))
    text = (skill / "SKILL.md").read_text(encoding="utf-8")
    m = re.match(r'---\nname: (.+)\ndescription: (".+")\n---\n', text)
    if not m:
        sys.exit(f'{skill.name}: SKILL.md needs a name, then a description in "double quotes" (a colon in an unquoted one breaks the plugin)')
    name, desc = m.group(1).strip(), json.loads(m.group(2))
    if name != skill.name:
        sys.exit(f"{skill.name}: folder name and skill name must match (got {name})")
    if len(desc) > 200:
        sys.exit(f"{skill.name}: description is {len(desc)} characters (200 max)")


def check_versions():
    """The page version lives in three places; they have to agree or existing HQs won't update."""
    hq = SKILLS / "humblebrag" / "templates" / "hq"
    found = {
        "hq.js": re.search(r"HB_PAGE_VERSION\s*=\s*[\"']([\d.]+)[\"']", (hq / "hq.js").read_text(encoding="utf-8")),
        "shared/hq.md": re.search(r"Current page version: ([\d.]+?)\.\*\*", (SHARED / "hq.md").read_text(encoding="utf-8")),
    }
    found = {k: m.group(1) if m else None for k, m in found.items()}
    if None in found.values() or len(set(found.values())) != 1:
        sys.exit(f"Page versions don't match: {found}")
    page = found["hq.js"]
    if page not in [r["version"] for r in json.loads((hq / "releases.json").read_text(encoding="utf-8")).values()]:
        sys.exit(f"releases.json has no entry for page version {page}")
    plugin = json.loads((ROOT / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))["version"]
    if not re.fullmatch(r"\d+\.\d+\.\d+", plugin):
        sys.exit(f"plugin.json version should look like 1.2.3 (got {plugin})")
    print(f"plugin {plugin}, page {page}")


def sync_shared(check_only):
    stale = []
    for skill in skills():
        for src in sorted(SHARED.glob("*.md")):
            copy = skill / "references" / src.name
            if copy.exists() and copy.read_bytes() == src.read_bytes():
                continue
            if copy.exists() and copy.stat().st_mtime > src.stat().st_mtime:
                sys.exit(f"{copy.relative_to(ROOT)} is newer than shared/{src.name}. Move any edits into shared/, delete the copy, and run this again.")
            stale.append((src, copy))
    if check_only and stale:
        sys.exit("Out of date (run tools/package.py): " + ", ".join(str(c.relative_to(ROOT)) for _, c in stale))
    for src, copy in stale:
        copy.parent.mkdir(exist_ok=True)
        shutil.copyfile(src, copy)
        print(f"copied {copy.relative_to(ROOT)}")


def build(name, members):
    out = DIST / name
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for f, arc in members:
            z.write(f, arc)
    print(f"{out.relative_to(ROOT)}  ({out.stat().st_size // 1024} KB)")
    return out


def main():
    check_only = "--check" in sys.argv[1:]
    for skill in skills():
        check_skill(skill)
    check_versions()
    sync_shared(check_only)
    if check_only:
        print("All good.")
        return
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    zips = [build(f"{s.name}.zip", [(f, f.relative_to(SKILLS)) for f in files(s)]) for s in skills()]
    zips.append(build("humblebrag-plugin.zip", [(f, f.relative_to(ROOT)) for part in PLUGIN_PARTS for f in files(ROOT / part)]))
    build("humblebrag-bundle.zip", [(f, f.name) for f in zips + [ROOT / "START-HERE.md", ROOT / "HOW-TO.md"]])


if __name__ == "__main__":
    main()
