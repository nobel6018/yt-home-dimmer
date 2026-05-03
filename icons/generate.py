#!/usr/bin/env python3
"""Generate Chrome extension icons. Run: python3 generate.py"""
from PIL import Image, ImageDraw
from pathlib import Path

OUT = Path(__file__).parent

def make_icon(size: int) -> Image.Image:
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    pad = s // 14
    radius = s // 4
    d.rounded_rectangle(
        [pad, pad, s - pad, s - pad],
        radius=radius,
        fill=(20, 20, 20, 255),
    )

    inner_pad = s // 4
    yt_box = [inner_pad, inner_pad + s // 16, s - inner_pad, s - inner_pad - s // 16]
    yt_radius = s // 12
    d.rounded_rectangle(yt_box, radius=yt_radius, fill=(120, 30, 30, 255))

    cx = s // 2
    cy = s // 2
    tw = s // 12
    th = s // 9
    triangle = [
        (cx - tw, cy - th),
        (cx - tw, cy + th),
        (cx + int(tw * 1.6), cy),
    ]
    d.polygon(triangle, fill=(180, 180, 180, 255))

    overlay = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rounded_rectangle(
        [pad, pad, s - pad, s - pad],
        radius=radius,
        fill=(0, 0, 0, 130),
    )
    img = Image.alpha_composite(img, overlay)

    return img.resize((size, size), Image.LANCZOS)


def main() -> None:
    for size in (16, 32, 48, 128):
        path = OUT / f"icon-{size}.png"
        make_icon(size).save(path)
        print(f"wrote {path}")


if __name__ == "__main__":
    main()
