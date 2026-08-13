#!/usr/bin/env python3
"""Regenerate the PWA icon PNGs in public/icons/ from the source SVGs in
scripts/.

Usage:
    pip install cairosvg
    python3 scripts/generate-icons.py

This script is a development utility only; it is not part of the app
runtime or the production build. The generated PNGs already live in
public/icons/ and are committed to the repository, so running this script
is only necessary if the source SVG artwork changes.
"""

from pathlib import Path

import cairosvg

ROOT = Path(__file__).resolve().parent.parent
ICONS_DIR = ROOT / "public" / "icons"
SOURCE = Path(__file__).resolve().parent / "icon-source.svg"
MASKABLE_SOURCE = Path(__file__).resolve().parent / "icon-maskable-source.svg"

# Standard (non-maskable) icon sizes. 180 doubles as the iOS
# apple-touch-icon; 192/512 are the minimum required by most installability
# checks (including Chrome's PWA criteria).
STANDARD_SIZES = [72, 96, 128, 144, 152, 180, 192, 384, 512]

# Maskable icons need extra padding baked into the artwork so platforms can
# safely crop them into circles/squircles without clipping the logo.
MASKABLE_SIZES = [192, 512]


def main():
    ICONS_DIR.mkdir(parents=True, exist_ok=True)

    for size in STANDARD_SIZES:
        out = ICONS_DIR / f"icon-{size}.png"
        cairosvg.svg2png(url=str(SOURCE), write_to=str(out), output_width=size, output_height=size)
        print(f"wrote {out.relative_to(ROOT)}")

    for size in MASKABLE_SIZES:
        out = ICONS_DIR / f"icon-maskable-{size}.png"
        cairosvg.svg2png(
            url=str(MASKABLE_SOURCE), write_to=str(out), output_width=size, output_height=size
        )
        print(f"wrote {out.relative_to(ROOT)}")

    # apple-touch-icon.png must not rely on alpha transparency, so it is a
    # plain copy of the 180x180 standard icon (which already has an opaque
    # background).
    import shutil

    apple_icon = ICONS_DIR / "apple-touch-icon.png"
    shutil.copyfile(ICONS_DIR / "icon-180.png", apple_icon)
    print(f"wrote {apple_icon.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
