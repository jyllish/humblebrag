#!/usr/bin/env python3
"""Package each HUMBLEBRAG skill as an uploadable ZIP in dist/.

Each skill gets its own copy of the shared files (shared/*.md → <skill>/references/),
because an uploaded skill can only read its own folder. Edit the shared files in shared/, never the copies.

Usage: python3 tools/package.py
"""
import pathlib, shutil, sys, zipfile, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
SHARED = ROOT / "shared"
DIST = ROOT / "dist"
SKIP = {".DS_Store", "__pycache__"}


def check(skill_dir):
    extra = [f for f in skill_dir.rglob("*") if f.name.lower() == "skill.md" and f != skill_dir / "SKILL.md"]
    if extra:
        sys.exit(f"{skill_dir.name}: only one SKILL.md allowed per skill (uploads reject the zip). Rename: " + ", ".join(str(f.relative_to(skill_dir)) for f in extra))
    text = (skill_dir / "SKILL.md").read_text(encoding="utf-8")
    m = re.match(r"---\nname: (.+)\ndescription: (.+)\n---\n", text)
    if not m:
        sys.exit(f"{skill_dir.name}: SKILL.md needs name and description frontmatter")
    name, desc = m.group(1).strip(), m.group(2).strip()
    if name != skill_dir.name:
        sys.exit(f"{skill_dir.name}: folder name and skill name must match (got {name})")
    if len(desc) > 200:
        sys.exit(f"{skill_dir.name}: description is {len(desc)} characters (200 max)")


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    for skill in sorted(p for p in SKILLS.iterdir() if (p / "SKILL.md").exists()):
        check(skill)
        out = DIST / f"{skill.name}.zip"
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
            for f in sorted(skill.rglob("*")):
                if f.is_file() and not (set(f.parts) & SKIP):
                    z.write(f, pathlib.Path(skill.name) / f.relative_to(skill))
            for f in sorted(SHARED.glob("*.md")):
                z.write(f, pathlib.Path(skill.name) / "references" / f.name)
        print(f"{out.relative_to(ROOT)}  ({out.stat().st_size // 1024} KB)")
    bundle = DIST / "humblebrag-bundle.zip"
    with zipfile.ZipFile(bundle, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(DIST.glob("humblebrag*.zip")):
            if f != bundle:
                z.write(f, f.name)
        for name in ("START-HERE.md", "HOW-TO.md"):
            z.write(ROOT / name, name)
    print(f"{bundle.relative_to(ROOT)}  ({bundle.stat().st_size // 1024} KB): the one file to share")


if __name__ == "__main__":
    main()
