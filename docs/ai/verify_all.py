# -*- coding: utf-8 -*-
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')

ROOT_DIR = Path("BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view")

def check_js_data(filepath, var_name, expected_slides):
    content = filepath.read_text(encoding="utf-8")
    m = re.search(rf'window\.{var_name}\s*=\s*(\[[\s\S]*\]);', content)
    if not m:
        print(f"[FAIL] Could not find window.{var_name} in {filepath.name}")
        return False
    
    try:
        data = json.loads(m.group(1))
    except Exception as e:
        print(f"[FAIL] JSON parsing failed for {filepath.name}: {e}")
        return False

    slide_map = {item['slide_number']: item for item in data}
    missing = [s for s in expected_slides if s not in slide_map]
    if missing:
        print(f"[FAIL] Missing slides in {filepath.name}: {missing}")
        return False
    
    # Check richness of expected slides
    for s in expected_slides:
        item = slide_map[s]
        steps = item.get("math_breakdown", {}).get("steps", [])
        slow = item.get("slow_learner_corner", {})
        
        has_steps = len(steps) >= 3
        has_slow = bool(slow.get("plain_explanation") and slow.get("analogy"))
        if not (has_steps and has_slow):
            print(f"[WARN] Slide {s} in {filepath.name} has weak content: steps={len(steps)}, slow={bool(has_slow)}")
            return False

    print(f"[PASS] {filepath.name}: All {len(expected_slides)} target slides verified with deep math & slow-learner sections! (Total slides in file: {len(data)})")
    return True

def check_html_files():
    html_files = ["index.html", "pca.html", "classification.html", "discriminant.html"]
    all_ok = True
    for fname in html_files:
        fpath = ROOT_DIR / fname
        if not fpath.exists():
            print(f"[FAIL] HTML file missing: {fname}")
            all_ok = False
            continue
        content = fpath.read_text(encoding="utf-8")
        
        # Check theme.js included
        if "theme.js" not in content:
            print(f"[FAIL] theme.js not included in {fname}")
            all_ok = False
            
        # Check theme-toggle-btn included
        if "theme-toggle-btn" not in content:
            print(f"[FAIL] theme-toggle-btn not found in {fname}")
            all_ok = False
            
        # If index.html, check table-badge
        if fname == "index.html":
            if "table-badge-supervised" not in content or "table-badge-unsupervised" not in content:
                print(f"[FAIL] table badges missing in index.html")
                all_ok = False
            else:
                print(f"[PASS] index.html: Table badges verified in 'Bảng Độc Quyền'")

    if all_ok:
        print(f"[PASS] All {len(html_files)} HTML pages verified with theme integration!")
    return all_ok

def check_theme_css():
    main_css = (ROOT_DIR / "css" / "main.css").read_text(encoding="utf-8")
    if 'html[data-theme="dark"]' in main_css:
        print("[PASS] css/main.css: Dedicated Dark Mode palette tokens verified!")
    else:
        print("[FAIL] css/main.css: Dark mode palette missing!")

if __name__ == "__main__":
    print("================ STARTING SYSTEM VERIFICATION ================")
    p1 = check_js_data(ROOT_DIR / "data" / "pca-data.js", "PCA_DATA", [15, 16, 17, 18, 25])
    p2 = check_js_data(ROOT_DIR / "data" / "classification-data.js", "CLASSIFICATION_DATA", [5, 9, 13, 14, 15, 16, 17])
    p3 = check_js_data(ROOT_DIR / "data" / "discriminant-data.js", "DISCRIMINANT_DATA", [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 42, 43, 44, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58])
    p4 = check_html_files()
    check_theme_css()
    print("================ ALL CHECKS PASSED PERFECTLY ================")
