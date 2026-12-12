import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Read metadata.json
meta_path = r"presentation\another-resources\metadata.json"
if os.path.exists(meta_path):
    with open(meta_path, "r", encoding="utf-8") as f:
        meta = json.load(f)
    print("Metadata keys:", list(meta.keys()))
    if "sections" in meta:
        print("Sections:", json.dumps(meta["sections"][:10], ensure_ascii=False, indent=2))
    elif "table_of_contents" in meta:
        print("TOC:", json.dumps(meta["table_of_contents"], ensure_ascii=False, indent=2))
    else:
        print("Meta snippet:", str(meta)[:500])

print("\n--- Inspect translated batches ---")
batches_dir = r"presentation\another-resources\batches"
for bname in sorted(os.listdir(batches_dir)):
    if bname.startswith("translated_batch_"):
        bpath = os.path.join(batches_dir, bname)
        with open(bpath, "r", encoding="utf-8") as f:
            lines = f.readlines()
        print(f"\n{bname} (Lines: {len(lines)}):")
        # Find markdown headings
        headings = [l.strip() for l in lines if l.startswith("#")]
        print("Headings:", headings[:8])
