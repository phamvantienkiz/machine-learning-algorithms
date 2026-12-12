import sys
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    s_orig = BeautifulSoup(f.read(), "html.parser")

with open(r"docs\ai\candidate_index.html", "r", encoding="utf-8") as f:
    s_cand = BeautifulSoup(f.read(), "html.parser")

# Check scripts
orig_scripts = [s.get("src") for s in s_orig.find_all("script") if s.get("src")]
cand_scripts = [s.get("src") for s in s_cand.find_all("script") if s.get("src")]
print("Orig scripts:", orig_scripts)
print("Cand scripts:", cand_scripts)
assert orig_scripts == cand_scripts, "Scripts mismatch!"

# Check stylesheets
orig_links = [l.get("href") for l in s_orig.find_all("link") if l.get("rel") == ["stylesheet"]]
cand_links = [l.get("href") for l in s_cand.find_all("link") if l.get("rel") == ["stylesheet"]]
print("Orig css:", orig_links)
print("Cand css:", cand_links)
assert orig_links == cand_links, "CSS links mismatch!"

print("Head and scripts are 100% identical!")
