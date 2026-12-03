import os
from PIL import Image

def convert_buildings():
    project_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    public_dir = os.path.join(project_dir, 'public')
    downloads_dir = os.path.expanduser('~/Downloads')

    new_files = {
        'Gedung-MA.jpg': 'Gedung-MA.webp',
        'Gedung-MADIN-yaitu-Madrasah-Diniyah.jpg': 'Gedung-MADIN.webp',
        'Gedung-MI.jpg': 'Gedung-MI.webp',
        'Gedung-RA.jpg': 'Gedung-RA.webp',
        'proses-pembangunan-GOR.jpg': 'Gedung-GOR-pembangunan.webp'
    }

    for src_name, target_webp in new_files.items():
        src_path = os.path.join(downloads_dir, src_name)
        if os.path.exists(src_path):
            img = Image.open(src_path)
            if img.mode in ("RGBA", "P"):
                img = img.convert("RGB")

            w, h = img.size
            if w > 900:
                new_w = 900
                new_h = int(h * (900 / w))
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)

            target_path = os.path.join(public_dir, target_webp)
            img.save(target_path, 'WEBP', quality=82, optimize=True)
            print(f"Successfully converted {src_name} -> {target_webp}: {os.path.getsize(target_path)/1024:.1f} KB")

if __name__ == '__main__':
    convert_buildings()
