"""Build a portable ZIP including the standard project and prebuilt dist, no credentials."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path(__file__).resolve().parent.parent
target = root / "dist" / "cs-atlas-portable.zip"
include = ["src","scripts","examples","dist","package.json","README.md","start.cmd","tests.mjs","tests-offline.mjs","tests-v3.mjs","tests-v31.mjs","tests-v32.mjs","tests-v33.mjs","tests-cpp.mjs"]
with ZipFile(target,"w",ZIP_DEFLATED) as z:
    for entry in include:
        p = root/entry
        for f in ([p] if p.is_file() else sorted(p.rglob("*"))):
            if f.is_file() and f != target and "__pycache__" not in f.parts:
                z.write(f, "cs-atlas/"+f.relative_to(root).as_posix())
print(target, target.stat().st_size, "bytes")
