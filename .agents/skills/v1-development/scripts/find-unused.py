#!/usr/bin/env python3
"""List V1 modules under src/ that no other module imports.

Usage (from the repo root):
    python3 .agents/skills/v1-development/scripts/find-unused.py [repo-root]

Resolves relative imports and the "@/..." alias (tsconfig paths "@/*" -> "src/*"),
including folder imports that resolve to index.ts(x). Skips Next.js entry files
(page, layout, route, ...), which the framework loads without an import, and
everything under src/app/v2. Exits 1 if anything is reported.

Not covered: assets referenced by URL (e.g. "/images/x.png" in public/), CSS
classes, and unused exports inside a file that is still imported. Search for
those by name with grep.
"""
from typing import Optional
import os
import re
import sys

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.getcwd())
SRC = os.path.join(ROOT, "src")
EXTENSIONS = (".ts", ".tsx")
IMPORT_RE = re.compile(r"""(?:\bfrom|\bimport)\s*\(?\s*["']([^"']+)["']""")
ENTRY_RE = re.compile(
    r"(^|/)(page|layout|route|loading|error|global-error|not-found|template|default|"
    r"middleware|proxy|instrumentation|opengraph-image|icon|sitemap|robots)\.(ts|tsx)$"
)

if not os.path.isdir(SRC):
    sys.exit(f"No src/ folder in {ROOT}. Run from the repo root or pass it as an argument.")

files = [
    os.path.join(dirpath, name)
    for dirpath, _, names in os.walk(SRC)
    for name in names
    if name.endswith(EXTENSIONS) and not name.endswith(".d.ts")
]


def resolve(spec: str, importer: str) -> Optional[str]:
    if spec.startswith("@/"):
        base = os.path.join(SRC, spec[2:])
    elif spec.startswith("."):
        base = os.path.normpath(os.path.join(os.path.dirname(importer), spec))
    else:
        return None  # a package, not a project file
    for candidate in (base, *(base + ext for ext in EXTENSIONS), *(os.path.join(base, "index" + ext) for ext in EXTENSIONS)):
        if os.path.isfile(candidate):
            return os.path.abspath(candidate)
    return None


imported = set()
for path in files:
    with open(path, encoding="utf-8") as handle:
        for spec in IMPORT_RE.findall(handle.read()):
            target = resolve(spec, path)
            if target and target != os.path.abspath(path):
                imported.add(target)

unused = []
for path in sorted(files):
    rel = os.path.relpath(path, ROOT).replace(os.sep, "/")
    if rel.startswith("src/app/v2/") or ENTRY_RE.search(rel):
        continue
    if os.path.abspath(path) not in imported:
        unused.append(rel)

for rel in unused:
    print("UNUSED:", rel)
if not unused:
    print("No unused modules found.")
sys.exit(1 if unused else 0)
