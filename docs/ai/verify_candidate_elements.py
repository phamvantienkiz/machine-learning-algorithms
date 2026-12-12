import sys
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

# 1. Check Passages
expected_passages = [
    "paper-abstract", "paper-intro", "paper-related", "paper-arch",
    "paper-interpret", "paper-ssl", "paper-experiments", "paper-conclusions"
]
print("--- Checking Passages ---")
for pid in expected_passages:
    el = soup.find(id=pid)
    if el:
        title = el.find(class_="paper-passage-title")
        t_text = title.get_text(strip=True)[:45] if title else ""
        print(f"  ✅ Passage {pid}: Found ('{t_text}...')")
    else:
        print(f"  ❌ Passage {pid}: MISSING!")

# 2. Check Pedagogical IDs
expected_pedagogical = [
    "sec-mod1-why-dl-fails", "sec-mod1-dict",
    "sec-mod2-diagram", "sec-mod2-attentive", "sec-mod2-feature-trans", 
    "sec-mod2-prior-scales", "sec-mod2-sparsity",
    "sec-mod3-simulator", "sec-mod3-3d",
    "sec-mod4-interpret", "sec-mod4-ssl",
    "sec-mod5-syn", "sec-mod5-benchmarks", "sec-mod5-comparison",
    "qa-accordion-container"
]
print("\n--- Checking Pedagogical Modules ---")
for mid in expected_pedagogical:
    el = soup.find(id=mid)
    if el:
        print(f"  ✅ Pedagogical Module #{mid}: Found")
    else:
        print(f"  ❌ Pedagogical Module #{mid}: MISSING!")

# 3. Check Figures
print("\n--- Checking Figures ---")
imgs = soup.find_all("img")
fig_srcs = [img.get("src") for img in imgs if "assets/figures/" in str(img.get("src"))]
print(f"Found {len(fig_srcs)} figures: {fig_srcs}")
for i in range(1, 8):
    expected_fn = f"assets/figures/figure_0{i}.png"
    if expected_fn in fig_srcs:
        print(f"  ✅ Figure {i} ({expected_fn}): Found")
    else:
        print(f"  ⚠️ Figure {i} ({expected_fn}): Not found directly by src")

# 4. Check Tables
print("\n--- Checking Tables ---")
tables = soup.find_all("table")
print(f"Total tables found: {len(tables)}")
for i, tab in enumerate(tables):
    rows = tab.find_all("tr")
    headers = [th.get_text(strip=True) for th in tab.find_all("th")][:4]
    print(f"  Table {i+1}: {len(rows)} rows, headers={headers}")

# 5. Check Q&A Accordion Items
print("\n--- Checking UIT Defense Q&A Items ---")
qa_items = soup.find_all(class_="qa-item")
print(f"Total Q&A items found: {len(qa_items)}")
