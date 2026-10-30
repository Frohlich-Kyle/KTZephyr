"""Generate the greyed-out "spent" variant of every gun and warrant sprite.

iOS Safari detaches any element inside an <svg><foreignObject> that carries a
CSS filter or opacity, so the spent state can't be done with `grayscale` in
Tailwind. We bake it into the PNG instead. See docs/09-react-notes.md.

Run after editing any art:

    python3 -m venv .venv && .venv/bin/pip install pillow
    .venv/bin/python scripts/make-spent.py

Output files are generated, never hand-edited.
"""

from pathlib import Path

from PIL import Image

FOLDERS = ("public/art/guns", "public/art/warrants")
BRIGHTNESS = 0.75  # matches the old Tailwind `brightness-75`
SUFFIX = "-spent"

root = Path(__file__).resolve().parent.parent

for folder in FOLDERS:
    for source in sorted((root / folder).glob("*.png")):
        if source.stem.endswith(SUFFIX):
            continue
        image = Image.open(source).convert("RGBA")
        red, green, blue, alpha = image.split()
        grey = (
            Image.merge("RGB", (red, green, blue))
            .convert("L")
            .point(lambda value: int(value * BRIGHTNESS))
        )
        target = source.with_name(source.stem + SUFFIX + ".png")
        Image.merge("RGBA", (grey, grey, grey, alpha)).save(target)
        print("wrote", target.relative_to(root))
