import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    content = f.read()

# Check for base64 or images
base64_imgs = re.findall(r'data:image/[^;]+;base64,[^"\']+', content)
print("Base64 images found:", len(base64_imgs))
for i, b in enumerate(base64_imgs):
    print(f"Img {i}: len {len(b)}")

# Check img src
img_srcs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content)
print("Img sources:", img_srcs[:15])
