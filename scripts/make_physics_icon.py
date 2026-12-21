import math, os
from PIL import Image, ImageDraw, ImageFilter

def render_icon(size=1024):
    img = Image.new("RGBA", (size, size), (7, 19, 30, 255))
    d = ImageDraw.Draw(img)

    # Radial glow
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([size*0.12, size*0.12, size*0.88, size*0.88], fill=(24, 110, 148, 120))
    glow = glow.filter(ImageFilter.GaussianBlur(size * 0.08))
    img = Image.alpha_composite(img, glow)
    d = ImageDraw.Draw(img)

    # Tilted orbital rings (physics experiment motif)
    cx, cy = size * 0.5, size * 0.53
    for rx, ry, rot, col in [
        (size*0.33, size*0.14, 28, (105, 213, 245, 230)),
        (size*0.33, size*0.14, -28, (69, 209, 139, 220)),
    ]:
        ring = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        rd = ImageDraw.Draw(ring)
        rd.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], outline=col, width=max(8, size//42))
        ring = ring.rotate(rot, center=(cx, cy), resample=Image.BICUBIC)
        img = Image.alpha_composite(img, ring)
    d = ImageDraw.Draw(img)

    # Pendulum stand & bob
    pivot_x, pivot_y = size * 0.5, size * 0.16
    bob_x, bob_y = size * 0.64, size * 0.62
    d.line([pivot_x-size*0.24, pivot_y, pivot_x+size*0.24, pivot_y], fill=(230, 245, 255, 255), width=max(10, size//36))
    d.line([pivot_x, pivot_y, bob_x, bob_y], fill=(255, 209, 102, 255), width=max(8, size//48))
    r_bob = size * 0.11
    d.ellipse([bob_x-r_bob, bob_y-r_bob, bob_x+r_bob, bob_y+r_bob], fill=(255, 92, 92, 255), outline=(255, 230, 150, 255), width=max(5, size//80))

    # Center nucleus
    r_nuc = size * 0.065
    d.ellipse([cx-r_nuc, cy-r_nuc, cx+r_nuc, cy+r_nuc], fill=(255, 209, 102, 255))
    return img

def main():
    base = render_icon(1024)
    os.makedirs("public", exist_ok=True)
    base.save("public/app-icon.png")
    res_root = "android/app/src/main/res"
    sizes = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    for folder, px in sizes.items():
        out_dir = os.path.join(res_root, folder)
        if os.path.isdir(out_dir):
            resized = base.resize((px, px), Image.LANCZOS)
            resized.save(os.path.join(out_dir, "ic_launcher.png"))
            resized.save(os.path.join(out_dir, "ic_launcher_round.png"))
            resized.save(os.path.join(out_dir, "ic_launcher_foreground.png"))

if __name__ == "__main__":
    main()
