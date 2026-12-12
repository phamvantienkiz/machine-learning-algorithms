import os
import glob
from PIL import Image

imgs = sorted(glob.glob('presentation/report/images/*.png'))
print(f"Total screenshots: {len(imgs)}")
for i, img in enumerate(imgs):
    im = Image.open(img)
    print(f"Image {i+1:02d}: {os.path.basename(img)} | Size: {im.size}")
