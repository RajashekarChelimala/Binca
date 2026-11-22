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

    # Output RGBA arrays initialized to 0
    out_rgba = np.zeros((h, w, 4), dtype=float)

    # ----------------------------------------------------
    # 1. CIRCULAR EMBLEM (Sub-pixel perfect circle)
    # Center: (338.0, 348.0), Radius: 128.5 px
    # ----------------------------------------------------
    dist = np.sqrt((X - 338.0)**2 + (Y - 348.0)**2)
    # Circle alpha with smooth anti-aliased 1.5px transition
    circle_alpha = np.clip((128.5 - dist) / 1.5, 0.0, 1.0)
    # The circle is only above the baseline of BINCA (Y <= 474)
    circle_alpha = np.where(Y <= 474, circle_alpha, 0.0)

    # Copy RGB from original image inside the circle
    emblem_mask = circle_alpha > 0.01
    out_rgba[emblem_mask, 0] = r[emblem_mask]
    out_rgba[emblem_mask, 1] = g[emblem_mask]
    out_rgba[emblem_mask, 2] = b[emblem_mask]
    out_rgba[emblem_mask, 3] = circle_alpha[emblem_mask] * 255.0

    # ----------------------------------------------------
    # 2. 'BINCA' LETTERS (x: 320 to 645, y: 418 to 478)
    # Authentic sampled navy: [8, 28, 86]
    # ----------------------------------------------------
    binca_box = (Y >= 418) & (Y <= 478) & (X >= 322) & (X <= 645)
    # Background in this region has brightness > 195
    # The letters have lower brightness
    # Compute alpha based on darkness
    # bg_level = 200, fg_level = 75
    binca_alpha = np.clip((195.0 - brightness) / (195.0 - 75.0), 0.0, 1.0)
    binca_mask = binca_box & (binca_alpha > 0.01)

    # Exclude the inner holes of B and A
    holes = np.zeros((h, w), dtype=bool)
    holes |= (Y >= 433) & (Y <= 447) & (X >= 346) & (X <= 358) & (brightness > 140)
    holes |= (Y >= 451) & (Y <= 469) & (X >= 346) & (X <= 358) & (brightness > 140)
    holes |= (Y >= 441) & (Y <= 463) & (X >= 607) & (X <= 621) & (brightness > 140)
    binca_mask = binca_mask & (~holes)

    # For BINCA letters, blend between original RGB (for authentic 3D texture/highlights) and defringed navy
    for i in range(3):
        # Defringe: remove background contribution (bg_color ~ 210)
        fg_est = (arr[:, :, i] - (1.0 - binca_alpha) * 215.0) / np.maximum(binca_alpha, 0.05)
        fg_est = np.clip(fg_est, 0, 255)
        # Use existing if circle already filled it with higher alpha
        replace = binca_mask & (binca_alpha * 255.0 > out_rgba[:, :, 3])
        out_rgba[replace, i] = fg_est[replace]
    
    replace_alpha = binca_mask & (binca_alpha * 255.0 > out_rgba[:, :, 3])
    out_rgba[replace_alpha, 3] = binca_alpha[replace_alpha] * 255.0

    # ----------------------------------------------------
    # 3. 'ENJOY OUR SERVICE' TAGLINE (x: 310 to 820, y: 494 to 538)
    # Terracotta orange: [188, 72, 38]
    # Background blue channel is ~220, orange blue channel is ~38
    # ----------------------------------------------------
    tag_box = (Y >= 494) & (Y <= 538) & (X >= 310) & (X <= 820)
    tag_alpha = np.clip((215.0 - b) / (215.0 - 50.0), 0.0, 1.0)
    # Ensure it only applies to orange saturated pixels (r > b + 15)
    tag_mask = tag_box & (tag_alpha > 0.01) & (r > b + 15)

    for i in range(3):
        fg_est = (arr[:, :, i] - (1.0 - tag_alpha) * 215.0) / np.maximum(tag_alpha, 0.05)
        fg_est = np.clip(fg_est, 0, 255)
        out_rgba[tag_mask, i] = fg_est[tag_mask]
    out_rgba[tag_mask, 3] = tag_alpha[tag_mask] * 255.0

    # Convert to image
    out_img = Image.fromarray(out_rgba.astype(np.uint8), mode='RGBA')

    # Crop to content with 24px padding
    bbox = out_img.getbbox()
    cropped = out_img.crop(bbox)
    pad = 24
    padded = Image.new('RGBA', (cropped.width + pad*2, cropped.height + pad*2), (0, 0, 0, 0))
    padded.paste(cropped, (pad, pad), cropped)

    out_dir = r"C:\Users\cgg\Desktop\Projects\Binca\public\images\brand"
    os.makedirs(out_dir, exist_ok=True)
    padded.save(os.path.join(out_dir, "binca-logo.png"))
    print(f"Saved pristine binca-logo.png: {padded.size}")

    # Generate test composites on white, gray, navy
    w_p, h_p = padded.size
    # White
    t_white = Image.new('RGB', (w_p, h_p), (255, 255, 255))
    t_white.paste(padded, (0, 0), padded)
    t_white.save(r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\perfect_on_white.png")

    # Gray
    t_gray = Image.new('RGB', (w_p, h_p), (243, 244, 246))
    t_gray.paste(padded, (0, 0), padded)
    t_gray.save(r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\perfect_on_gray.png")

    # Dark Navy
    t_navy = Image.new('RGB', (w_p, h_p), (10, 28, 61))
    t_navy.paste(padded, (0, 0), padded)
    t_navy.save(r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\perfect_on_navy.png")

    # Also generate the white-text logo variant for dark backgrounds
    # Where 'BINCA' letters are crisp white (#ffffff)
    white_arr = np.array(padded)
    # Find navy letters in lower region
    y_idx = np.arange(h_p)[:, None]
    y_min_binca = pad + int((bbox[3] - bbox[1]) * 0.58)
    y_max_binca = pad + int((bbox[3] - bbox[1]) * 0.82)
    navy_text_pixels = (white_arr[:, :, 3] > 60) & (white_arr[:, :, 0] < 90) & (white_arr[:, :, 1] < 100) & (y_idx >= y_min_binca) & (y_idx <= y_max_binca)
    white_arr[navy_text_pixels, 0] = 255
    white_arr[navy_text_pixels, 1] = 255
    white_arr[navy_text_pixels, 2] = 255
    white_logo = Image.fromarray(white_arr, mode='RGBA')
    white_logo.save(os.path.join(out_dir, "binca-logo-white.png"))

    # Test white logo on navy
    t_navy_white = Image.new('RGB', (w_p, h_p), (10, 28, 61))
    t_navy_white.paste(white_logo, (0, 0), white_logo)
    t_navy_white.save(r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\perfect_white_on_navy.png")

    print("All test composites saved!")

build_perfect_logo()
