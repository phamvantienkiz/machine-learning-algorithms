import glob, re

files = glob.glob('presentation/view/**/*.js', recursive=True) + glob.glob('presentation/view/*.html') + glob.glob('presentation/view/**/*.css', recursive=True)

print("=== CHECKING THEME AND COLOR ISSUES ===")
for f in sorted(files):
    with open(f, 'r', encoding='utf-8') as fp:
        content = fp.read()
    
    # Check for hardcoded colors in inline styles or strings
    inline_styles = re.findall(r'style=["\']([^"\']+)["\']', content)
    for s in inline_styles:
        if any(k in s for k in ['background', 'color', 'border']):
            # check if it uses raw hex like #fff, #000, #eee, #1e293b, etc.
            raw_colors = re.findall(r'#(?:[0-9a-fA-F]{3}){1,2}\b|rgba?\([^)]+\)', s)
            if raw_colors:
                print(f"[{f}] Inline style with raw colors: {s}")

    # Check for string templates in JS
    if f.endswith('.js'):
        template_styles = re.findall(r'style=["\']([^"\']+)["\']', content)
        for s in template_styles:
            raw_colors = re.findall(r'#(?:[0-9a-fA-F]{3}){1,2}\b|rgba?\([^)]+\)', s)
            if raw_colors:
                print(f"[{f} (JS Template)] Raw colors: {s}")
