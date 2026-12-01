import os
from PIL import Image

def compress_images():
    public_dir = os.path.dirname(os.path.abspath(__file__))

    files_to_compress = [
        'KH-Agus-Salim-Yahdi.png',
        'Kiai-Nur-Hasan.png',
        'Romo-KH-Moh-Yahdi-Mathlab.png',
        'foto-kegiatan.png',
        'logo-kemenag.png'
    ]

    for fname in files_to_compress:
        path = os.path.join(public_dir, fname)
        if os.path.exists(path):
            img = Image.open(path)
            if img.mode in ("RGBA", "P"):
                img = img.convert("RGBA")

            # Resize if dimensions are huge (> 1000px)
            w, h = img.size
            if w > 800:
                new_w = 800
                new_h = int(h * (800 / w))
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)

            # Save compressed WebP version
            webp_name = os.path.splitext(fname)[0] + '.webp'
            webp_path = os.path.join(public_dir, webp_name)
            img.save(webp_path, 'WEBP', quality=82, optimize=True)

            # Also save compressed PNG version
            img.save(path, 'PNG', optimize=True)
            print(f"Compressed {fname}: original -> webp: {os.path.getsize(webp_path)/1024:.1f} KB, png: {os.path.getsize(path)/1024:.1f} KB")

if __name__ == '__main__':
    compress_images()
