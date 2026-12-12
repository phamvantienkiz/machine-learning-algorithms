import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

batches_dir = r"presentation\another-resources\batches"
for bname in ["translated_batch_01.md", "translated_batch_02.md", "translated_batch_03.md", "translated_batch_04.md"]:
    bpath = os.path.join(batches_dir, bname)
    print(f"\n==================== {bname} ====================")
    with open(bpath, "r", encoding="utf-8") as f:
        text = f.read()
    # Print first 2000 chars of each
    print(text[:1500])
