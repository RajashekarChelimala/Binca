import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

def generate_assets():
    src_path = r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\.user_uploaded\media_1795330439614_484d3e7d.webp"
    img = Image.open(src_path).convert("RGBA")
    arr = np.array(img).astype(float)
    h, w, _ = arr.shape
    Y, X = np.ogrid[:h, :w]
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    diff = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    brightness = np.mean(arr, axis=2)

    # 1. Circle emblem mask
    in_circle = ((X - 338.0)**2 + (Y - 348.0)**2 <= 130.5**2)
    emblem = in_circle & (Y <= 476)

    # 2. BINCA letters mask
    binca_region = (Y >= 420) & (Y <= 478) & (X >= 315) & (X <= 645)
    binca_core = binca_region & ((brightness < 145) & ((b > r + 3) | (brightness < 115)))
    binca_closed = ndimage.binary_closing(binca_core, structure=np.ones((3, 3)), iterations=1)

    # 3. Tagline ENJOY OUR SERVICE mask
    tagline_region = (Y >= 492) & (Y <= 540) & (X >= 310) & (X <= 820)
    tagline_core = tagline_region & (r > b + 18) & (r > g + 7)
    tagline_closed = ndimage.binary_closing(tagline_core, structure=np.ones((2, 2)), iterations=1)

    # Holes inside letters B and A
    holes = np.zeros((h, w), dtype=bool)
    holes |= (Y >= 434) & (Y <= 446) & (X >= 346) & (X <= 357) & (brightness > 130)
    holes |= (Y >= 452) & (Y <= 468) & (X >= 346) & (X <= 358) & (brightness > 130)
    holes |= (Y >= 442) & (Y <= 462) & (X >= 607) & (X <= 620) & (brightness > 130)

    final_mask = (emblem | binca_closed | tagline_closed) & (~holes)

    # Build smooth anti-aliased alpha
    alpha_raw = final_mask.astype(float) * 255.0
    alpha_img = Image.fromarray(alpha_raw.astype(np.uint8), mode='L')
    alpha_blurred = alpha_img.filter(ImageFilter.GaussianBlur(radius=0.7))
    alpha_arr = np.array(alpha_blurred).astype(float)
    # Contrast stretch for crisp yet anti-aliased edge
    alpha_clean = np.clip((alpha_arr - 25) * 1.25, 0, 255).astype(np.uint8)

    # Standard logo
    out_arr = np.copy(arr).astype(np.uint8)
    out_arr[:, :, 3] = alpha_clean
    full_logo = Image.fromarray(out_arr, mode='RGBA')

    # Crop to content
    bbox = full_logo.getbbox() # (left, top, right, bottom)
    cropped = full_logo.crop(bbox)

    # Add 24px padding around
    pad = 24
    padded_standard = Image.new('RGBA', (cropped.width + pad*2, cropped.height + pad*2), (0, 0, 0, 0))
    padded_standard.paste(cropped, (pad, pad), cropped)

    # Save to public/images/brand
    out_dir = r"C:\Users\cgg\Desktop\Projects\Binca\public\images\brand"
    os.makedirs(out_dir, exist_ok=True)
    padded_standard.save(os.path.join(out_dir, "binca-logo.png"))

    # Also create White-Text Variant for dark backgrounds (where "BINCA" is bright white)
    white_arr = np.copy(np.array(padded_standard))
    # In padded image, find pixels of 'BINCA' letters: they are navy (high alpha, low R/G, higher B, brightness < 100)
    # Replace navy letters with crisp white (#ffffff)
    binca_pixels = (white_arr[:, :, 3] > 100) & (white_arr[:, :, 0] < 80) & (white_arr[:, :, 1] < 90) & (white_arr[:, :, 2] > white_arr[:, :, 0] + 5)
    # Only in the lower half where text is (y > pad + 150)
    text_y_threshold = pad + int((bbox[3] - bbox[1]) * 0.58)
    text_y_max = pad + int((bbox[3] - bbox[1]) * 0.82)
    binca_text_mask = binca_pixels & (np.arange(white_arr.shape[0])[:, None] >= text_y_threshold) & (np.arange(white_arr.shape[0])[:, None] <= text_y_max)

    white_arr[binca_text_mask, 0] = 255
    white_arr[binca_text_mask, 1] = 255
    white_arr[binca_text_mask, 2] = 255
    
    white_logo = Image.fromarray(white_arr, mode='RGBA')
    white_logo.save(os.path.join(out_dir, "binca-logo-white.png"))

    # Also create standalone Emblem (circular badge only)
    emblem_alpha = (emblem & (Y <= 455)).astype(float) * 255.0
    emblem_img = Image.fromarray(emblem_alpha.astype(np.uint8), mode='L').filter(ImageFilter.GaussianBlur(radius=0.7))
    emblem_alpha_arr = np.clip((np.array(emblem_img).astype(float) - 25) * 1.25, 0, 255).astype(np.uint8)
    emblem_arr = np.copy(arr).astype(np.uint8)
    emblem_arr[:, :, 3] = emblem_alpha_arr
    emblem_full = Image.fromarray(emblem_arr, mode='RGBA')
    emblem_crop = emblem_full.crop(emblem_full.getbbox())
    emblem_padded = Image.new('RGBA', (emblem_crop.width + 20, emblem_crop.height + 20), (0, 0, 0, 0))
    emblem_padded.paste(emblem_crop, (10, 10), emblem_crop)
    emblem_padded.save(os.path.join(out_dir, "binca-emblem.png"))

    # Test on various backgrounds to verify
    test_w = padded_standard.width
    test_h = padded_standard.height

    # 1. On white background:
    bg_white = Image.new('RGB', (test_w, test_h), (255, 255, 255))
    bg_white.paste(padded_standard, (0, 0), padded_standard)
    bg_white.save(r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\test_on_white.png")

    # 2. On dark navy background:
    bg_navy = Image.new('RGB', (test_w, test_h), (10, 28, 61)) # #0a1c3d
    bg_navy.paste(white_logo, (0, 0), white_logo)
    bg_navy.save(r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\test_on_navy.png")

    # 3. On light gray background:
    bg_gray = Image.new('RGB', (test_w, test_h), (243, 244, 246)) # #f3f4f6
    bg_gray.paste(padded_standard, (0, 0), padded_standard)
    bg_gray.save(r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\test_on_gray.png")

    print('Assets generated successfully!')
    print(f'Standard logo size: {padded_standard.size}')
    print(f'White logo size: {white_logo.size}')
    print(f'Emblem size: {emblem_padded.size}')

generate_assets()
