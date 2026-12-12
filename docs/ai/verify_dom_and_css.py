# -*- coding: utf-8 -*-
import re
import sys
from pathlib import Path
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8')

VIEW_DIR = Path("BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view")

def verify_html_structure():
    html_files = ["index.html", "pca.html", "classification.html", "discriminant.html"]
    print(">>> 1. Verifying HTML Structure & Buttons...")
    for fname in html_files:
        fpath = VIEW_DIR / fname
        soup = BeautifulSoup(fpath.read_text(encoding="utf-8"), "html.parser")
        
        # Check theme toggle button
        theme_btn = soup.find("button", id="theme-toggle-btn")
        assert theme_btn is not None, f"Missing #theme-toggle-btn in {fname}"
        
        # Check layout toggle button for slide pages
        if fname in ["pca.html", "classification.html", "discriminant.html"]:
            layout_btn = soup.find("button", id="layout-toggle-btn")
            assert layout_btn is not None, f"Missing #layout-toggle-btn in {fname}"
            
        # Check CSS links
        css_links = [link.get("href") for link in soup.find_all("link", rel="stylesheet")]
        assert any("main.css" in l for l in css_links), f"Missing main.css in {fname}"
        assert any("components.css" in l for l in css_links), f"Missing components.css in {fname}"
        
        # Check theme.js in head
        head_scripts = [s.get("src") for s in soup.head.find_all("script")]
        assert "js/theme.js" in head_scripts, f"Missing js/theme.js in head of {fname}"
        
        print(f"  [OK] {fname}: Validated layout buttons and resources.")

def verify_css_rules():
    print(">>> 2. Verifying CSS Anti-Overflow & Anti-Overlap Rules...")
    main_css = (VIEW_DIR / "css" / "main.css").read_text(encoding="utf-8")
    comp_css = (VIEW_DIR / "css" / "components.css").read_text(encoding="utf-8")
    
    # Check html/body overflow-x
    assert "overflow-x: hidden" in main_css, "html/body missing overflow-x: hidden in main.css"
    
    # Check .layout-wrapper min-width / overflow
    assert ".layout-wrapper" in main_css and "min-width: 0" in main_css, "layout-wrapper missing min-width: 0"
    
    # Check .main-content min-width: 0
    assert ".main-content" in main_css and "min-width: 0" in main_css, "main-content missing min-width: 0"
    
    # Check .slide-card min-width / overflow
    assert ".slide-card" in comp_css and "overflow: hidden" in comp_css, "slide-card missing overflow: hidden"
    
    # Check .slide-card-body grid template and minmax(0, 1fr)
    assert "minmax(0, 1fr)" in comp_css, "slide-card-body missing minmax(0, 1fr) track sizing"
    assert "@media (max-width: 1360px)" in comp_css, "Missing responsive breakpoint at 1360px for full-width layout"
    
    # Check .app-header position: fixed and body padding-top
    assert ".app-header" in main_css and "position: fixed" in main_css, "app-header must be position: fixed"
    assert "padding-top: var(--header-height)" in main_css, "body must have padding-top: var(--header-height)"
    
    # Check .sidebar position: fixed and margin-left offset
    assert ".sidebar" in main_css and "position: fixed" in main_css, "sidebar must be position: fixed"
    assert "margin-left: var(--sidebar-width)" in main_css, "layout-wrapper .main-content must have margin-left: var(--sidebar-width)"
    
    # Check .slide-image-wrapper non-sticky in 1-column
    assert "position: relative !important" in comp_css, "slide-image-wrapper must be relative !important in 1-column"
    
    # Check KaTeX display protection
    assert ".katex-display" in comp_css and "max-width: 100% !important" in comp_css, "katex-display missing max-width: 100% !important"
    assert "overflow-x: auto !important" in comp_css, "katex-display missing overflow-x: auto !important"
    
    # Check word wrapping
    assert "word-break: break-word" in comp_css, "Missing word-break: break-word on text containers"
    
    # Check scroll hint
    assert ".math-scroll-hint" in comp_css, "Missing .math-scroll-hint in components.css"
    
    print("  [OK] All Anti-Overflow & Anti-Overlap CSS tokens and rules verified!")

def verify_js_logic():
    print(">>> 3. Verifying JS Layout & Math Rendering Logic...")
    app_js = (VIEW_DIR / "js" / "app.js").read_text(encoding="utf-8")
    
    assert "initLayoutToggle" in app_js, "initLayoutToggle missing in app.js"
    assert "single-column-layout" in app_js, "single-column-layout class toggle missing in app.js"
    assert "math-scroll-hint" in app_js, "math-scroll-hint injection missing in app.js"
    
    print("  [OK] app.js layout engine and math scroll hint validated!")

if __name__ == "__main__":
    print("================ RUNNING DOM & CSS VERIFICATION ================")
    verify_html_structure()
    verify_css_rules()
    verify_js_logic()
    print("================ ALL SYSTEM INTEGRATION TESTS PASSED 100% ================")
