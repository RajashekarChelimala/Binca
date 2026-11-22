import os
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
from scipy import ndimage

def process():
    src_path = r"C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\.user_uploaded\media_1795330439614_484d3e7d.webp"
    img = Image.open(src_path).convert("RGBA")
    arr = np.array(img).astype(float)
    h, w, _ = arr.shape

    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    max_c = np.maximum(np.maximum(r, g), b)
    min_c = np.minimum(np.minimum(r, g), b)
    diff = max_c - min_c

    # Bounding box of the logo
    min_x, max_x = 195, 830
    min_y, max_y = 195, 545

    # Color classifications
    is_navy = (b > r + 12) & (r < 110) & (g < 130)
    is_green = (g > r + 15) & (g > b + 10)
    is_orange = (r > b + 30) & (r > g + 15)
    is_dark_letters = (b > r + 8) & (r < 65) & (g < 65)
    is_bevel = (b > r + 14) & (diff > 18)

    # Core elements
    core = (is_navy | is_green | is_orange | is_dark_letters | is_bevel)

    mask = np.zeros((h, w), dtype=bool)
    mask[min_y:max_y, min_x:max_x] = core[min_y:max_y, min_x:max_x]

    # Dilate slightly to include smooth edges and white separators between slices
    # Notice: inside the circle emblem (y: 200 to 450, x: 200 to 480)
    # The separators between navy, green, and orange are white/silver
    emblem_mask = np.zeros((h, w), dtype=bool)
    emblem_mask[195:460, 195:480] = True
    
    # Fill small holes inside the emblem so the white dividers are kept solid
    emblem_core = mask & emblem_mask
    emblem_filled = ndimage.binary_fill_holes(emblem_core)
    
    # Combine
    combined = mask | emblem_filled

    # Smooth the boundary with morphological closing
    struct = ndimage.generate_binary_structure(2, 2)
    cleaned = ndimage.binary_closing(combined, structure=struct, iterations=1)

    # Check inner holes of letters B and A in 'BINCA'
    # Letter B: around x: 240-290, y: 440-520
    # Letter A: around x: 550-630, y: 440-520
    # Let's ensure the background holes inside B and A are transparent
    # The holes in B and A have neutral background (diff < 15, high brightness)
    is_bg = (diff < 16) & (r > 160)
    cleaned = cleaned & (~is_bg)

    # Convert boolean mask to float alpha (0.0 to 1.0)
    alpha = cleaned.astype(float) * 255.0

    # Apply slight gaussian blur to alpha for smooth anti-aliased edge
    alpha_img = Image.fromarray(alpha.astype(np.uint8), mode='L')
    alpha_img = alpha_img.filter(ImageFilter.GaussianBlur(radius=0.8))

    # Apply threshold ramp to keep crisp edges without jagged aliasing
    alpha_arr = np.array(alpha_img).astype(float)
    alpha_arr = np.clip((alpha_arr - 30) * 1.3, 0, 255)

    # Assemble output RGBA
    out_arr = np.copy(arr).astype(np.uint8)
    out_arr[:, :, 3] = alpha_arr.astype(np.uint8)

    # Remove the background tint from edge pixels (defringe)
    # Where alpha is semi-transparent, clamp RGB to logo colors rather than white wall
    out_img = Image.fromarray(out_arr, mode='RGBA')

    # Crop to content
    bbox = out_img.getbbox()
    print('Bounding box:', bbox)
    cropped = out_img.crop(bbox)

    # Add 20px padding around
    padded = Image.new('RGBA', (cropped.width + 40, cropped.height + 40), (0, 0, 0, 0))
    padded.paste(cropped, (20, 20), cropped)

    os.makedirs(r'C:\Users\cgg\Desktop\Projects\Binca\public\images\brand', exist_ok=True)
    padded.save(r'C:\Users\cgg\Desktop\Projects\Binca\public\images\brand\binca-logo.png')
    print('Saved binca-logo.png, size:', padded.size)

    # Also save to artifact directory for preview
    padded.save(r'C:\Users\cgg\.gemini\antigravity\brain\276898f9-b1d7-4002-ab4f-04c664575c80\binca-logo-preview.png')

process()
