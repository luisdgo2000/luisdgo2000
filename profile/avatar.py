"""Optional: pip install Pillow, then python profile/avatar.py profile/avatar.jpg.
Generates only a 40x40 grayscale map; original photo is not necessary in the repo.
Use a tightly cropped face on a plain light background.
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageOps
im=ImageOps.fit(Image.open(sys.argv[1]).convert('RGB'),(40,40),method=Image.Resampling.LANCZOS)
# near-white background is empty; all other cells are mapped by luminance.
px=[0 if min(p)>225 and max(p)-min(p)<25 else min(7,max(1,round((255-(.299*p[0]+.587*p[1]+.114*p[2]))/255*6)+1)) for p in im.getdata()]
Path(__file__).with_name('avatar-grid.json').write_text(json.dumps([px[i:i+40] for i in range(0,1600,40)]))
