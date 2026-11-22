import os
import numpy as np
from PIL import Image

def build_perfect_logo():
    src_path = r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\.user_uploaded\media_1795330439614_484d3e7d.webp"
    img = Image.open(src_path).convert("RGBA")
    arr = np.array(img).astype(float)
    h, w, _ = arr.shape
    Y, X = np.ogrid[:h, :w]
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    brightness = (r + g + b) / 3.0

    # 1. Output RGBA array
    out_rgba = np.zeros((h, w, 4), dtype=float)

    # 2. CIRCULAR EMBLEM
    # Center: (338.0, 348.0), Radius: 128.5 px
    dist = np.sqrt((X - 338.0)**2 + (Y - 348.0)**2)
    circle_alpha = np.clip((128.5 - dist) / 1.5, 0.0, 1.0)
    emblem_mask = circle_alpha > 0.01
    out_rgba[emblem_mask, 0] = r[emblem_mask]
    out_rgba[emblem_mask, 1] = g[emblem_mask]
    out_rgba[emblem_mask, 2] = b[emblem_mask]
    out_rgba[emblem_mask, 3] = circle_alpha[emblem_mask] * 255.0

    # 3. COMPLETE 'BINCA' LETTERS (Y from 375 to 478, X from 322 to 645)
    binca_box = (Y >= 375) & (Y <= 478) & (X >= 322) & (X <= 645)
    binca_alpha = np.clip((165.0 - brightness) / (165.0 - 65.0), 0.0, 1.0)
    binca_mask = binca_box & (binca_alpha > 0.01)

    # Exclude counters/holes in B and A
    holes = np.zeros((h, w), dtype=bool)
    holes |= (Y >= 402) & (Y <= 425) & (X >= 346) & (X <= 362) & (brightness > 115)
    holes |= (Y >= 436) & (Y <= 468) & (X >= 344) & (X <= 360) & (brightness > 115)
    holes |= (Y >= 435) & (Y <= 468) & (X >= 604) & (X <= 622) & (brightness > 115)
    binca_mask = binca_mask & (~holes)

    # Defringe and blend BINCA letters
    for i in range(3):
        fg_est = (arr[:, :, i] - (1.0 - binca_alpha) * 215.0) / np.maximum(binca_alpha, 0.05)
        fg_est = np.clip(fg_est, 0, 255)
        replace = binca_mask & (binca_alpha * 255.0 >= out_rgba[:, :, 3])
        out_rgba[replace, i] = fg_est[replace]
    
    replace_alpha = binca_mask & (binca_alpha * 255.0 >= out_rgba[:, :, 3])
    out_rgba[replace_alpha, 3] = binca_alpha[replace_alpha] * 255.0

    # 4. 'ENJOY OUR SERVICE' TAGLINE (Y from 492 to 538, X from 310 to 825)
    tag_box = (Y >= 492) & (Y <= 538) & (X >= 310) & (X <= 825)
    tag_alpha = np.clip((215.0 - b) / (215.0 - 55.0), 0.0, 1.0)
    tag_mask = tag_box & (tag_alpha > 0.01) & (r > b + 15)

    for i in range(3):
        fg_est = (arr[:, :, i] - (1.0 - tag_alpha) * 215.0) / np.maximum(tag_alpha, 0.05)
        fg_est = np.clip(fg_est, 0, 255)
        out_rgba[tag_mask, i] = fg_est[tag_mask]
    out_rgba[tag_mask, 3] = tag_alpha[tag_mask] * 255.0

    # Build image
    out_img = Image.fromarray(out_rgba.astype(np.uint8), mode='RGBA')
    bbox = out_img.getbbox()
    cropped = out_img.crop(bbox)

    pad = 20
    padded = Image.new('RGBA', (cropped.width + pad*2, cropped.height + pad*2), (0, 0, 0, 0))
    padded.paste(cropped, (pad, pad), cropped)

    out_dir = r"C:\Users\cgg\Desktop\Projects\Binca\public\images\brand"
    os.makedirs(out_dir, exist_ok=True)
    padded.save(os.path.join(out_dir, "binca-logo.png"))

    # Create white text variant for dark backgrounds
    white_arr = np.array(padded).astype(float)
    h_p, w_p, _ = white_arr.shape
    Y_p, X_p = np.ogrid[:h_p, :w_p]
    is_text_navy = (Y_p >= 150) & (white_arr[:, :, 0] < 55) & (white_arr[:, :, 1] < 65) & (white_arr[:, :, 3] > 40)
    white_arr[is_text_navy, 0] = 255
    white_arr[is_text_navy, 1] = 255
    white_arr[is_text_navy, 2] = 255
    white_img = Image.fromarray(white_arr.astype(np.uint8), mode='RGBA')
    white_img.save(os.path.join(out_dir, "binca-logo-white.png"))
    print("Regenerated binca-logo.png and binca-logo-white.png with complete letters NCA")

if __name__ == "__main__":
    build_perfect_logo()
