import os
from PIL import Image

def compress_images():
    project_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    public_dir = os.path.join(project_dir, 'public')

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

            w, h = img.size
            if w > 800:
                new_w = 800
                new_h = int(h * (800 / w))
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)

            webp_name = os.path.splitext(fname)[0] + '.webp'
            webp_path = os.path.join(public_dir, webp_name)
            img.save(webp_path, 'WEBP', quality=82, optimize=True)
            print(f"Compressed {fname} -> {webp_name}: {os.path.getsize(webp_path)/1024:.1f} KB")

if __name__ == '__main__':
    compress_images()
