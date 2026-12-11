"""Build the self-hosted display font and hero feed images.

Usage:
    pip install fonttools brotli pillow
    python tools/build-assets.py path/to/NotoSerifSC[wght].ttf

The serif font is subset to the characters actually used in headings, card
titles and prices, so it stays small. Re-run this after adding new cases or
changing headline copy (missing glyphs fall back to the system serif).
Source font: https://github.com/google/fonts/tree/main/ofl/notoserifsc (OFL).
"""
import pathlib
import re
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent


def collect_text() -> str:
    text = (ROOT / "index.html").read_text(encoding="utf-8")
    text = re.sub(r"<script.*?</script>", "", text, flags=re.S)
    chars = set(re.sub(r"<[^>]+>", "", text))
    field = re.compile(r"""["']?(?:title|label|category|style|copyTitle)["']?\s*:\s*(["'])(.*?)\1""")
    for name in ("app.js", "new-cases.js", "recent-cases.js", "industry-cases.js"):
        for _, value in field.findall((ROOT / name).read_text(encoding="utf-8")):
            chars.update(value)
    chars.update(map(chr, range(0x20, 0x7F)))
    chars.update("，。、：；！？「」『』“”‘’（）《》·—…¥＋→←↑↓↗×")
    return "".join(sorted(c for c in chars if not c.isspace() or c == " "))


def build_fonts(source: pathlib.Path) -> None:
    out_dir = ROOT / "assets" / "fonts"
    out_dir.mkdir(parents=True, exist_ok=True)
    text = collect_text()
    print(f"{len(text)} glyphs")
    for weight in (700, 900):
        font = TTFont(source)
        font = instancer.instantiateVariableFont(font, {"wght": weight})
        options = subset.Options()
        options.flavor = "woff2"
        options.layout_features = ["kern", "liga", "vert", "halt", "palt"]
        options.name_IDs = [0, 1, 2, 3, 4, 5, 6]
        subsetter = subset.Subsetter(options)
        subsetter.populate(text=text)
        subsetter.subset(font)
        target = out_dir / f"xa-serif-{weight}.woff2"
        font.flavor = "woff2"
        font.save(target)
        print(target.name, target.stat().st_size // 1024, "KB")


def build_feed_images() -> None:
    previews = ROOT / "assets" / "previews"
    for cover in sorted(previews.glob("*-01.webp")):
        target = cover.with_name(cover.stem + "-m.webp")
        with Image.open(cover) as im:
            im = im.convert("RGB")
            im.thumbnail((360, 480), Image.LANCZOS)
            im.save(target, "WEBP", quality=78, method=6)
    print("feed images done")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    build_fonts(pathlib.Path(sys.argv[1]))
    build_feed_images()
