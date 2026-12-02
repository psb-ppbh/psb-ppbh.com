import os
from PIL import Image

def compress_campus():
    project_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    public_dir = os.path.join(project_dir, 'public')

    jpg_files = [
        'Gedung-MTS.jpg',
        'Gedung-smk.jpg',
        'Gedumg-MA-pagi.jpg',
        'Gedung-MA-sore-hari.jpg',
        'Kantor-PSB-YPPBH.jpg',
        'kantor-smk.jpg',
        "landscape-komplek-lembga-ditengah2-kampung-Qur'an.jpg",
        'peresmian-smk.jpg'
    ]

    for fname in jpg_files:
        path = os.path.join(public_dir, fname)
        if os.path.exists(path):
            img = Image.open(path)
            if img.mode in ("RGBA", "P"):
                img = img.convert("RGB")

            w, h = img.size
            if w > 900:
                new_w = 900
                new_h = int(h * (900 / w))
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)

            webp_name = os.path.splitext(fname)[0] + '.webp'
            webp_path = os.path.join(public_dir, webp_name)
            img.save(webp_path, 'WEBP', quality=80, optimize=True)
            print(f"Compressed {fname} -> {webp_name}: {os.path.getsize(webp_path)/1024:.1f} KB")

if __name__ == '__main__':
    compress_campus()
