# -*- coding: utf-8 -*-
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')

DATA_DIR = Path("BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data")

def fix_latex_file(fname, varname):
    fpath = DATA_DIR / fname
    content = fpath.read_text(encoding="utf-8")
    m = re.search(rf'window\.{varname}\s*=\s*(\[[\s\S]*\]);', content)
    if not m:
        print(f"Could not parse {fname}")
        return
    data = json.loads(m.group(1))
    
    fixes_count = 0
    
    for s in data:
        # Check and fix slide 15 in discriminant
        if fname == "discriminant-data.js" and s['slide_number'] == 15:
            for step in s.get('math_breakdown', {}).get('steps', []):
                if r'\ end{bmatrix}' in step.get('latex', ''):
                    step['latex'] = step['latex'].replace(r'\ end{bmatrix}', r'\end{bmatrix}')
                    fixes_count += 1
                    print(f"Fixed \\ end{{bmatrix}} in {fname} Slide 15 Step {step['step_num']}")
            if r'\frac{1}{n-1}' in s.get('lecturer_voice', '') and '$' not in s['lecturer_voice']:
                s['lecturer_voice'] = s['lecturer_voice'].replace(r'V = \frac{1}{n-1} X^T X', r'$V = \frac{1}{n-1} X^T X$')
                s['lecturer_voice'] = s['lecturer_voice'].replace(r'TSS = X^T X', r'$TSS = X^T X$')
                s['lecturer_voice'] = s['lecturer_voice'].replace(r'g = 0', r'$g = \mathbf{0}$')
                s['lecturer_voice'] = s['lecturer_voice'].replace(r'p chiều', r'$p$ chiều')
                s['lecturer_voice'] = s['lecturer_voice'].replace(r'p x p', r'$p \times p$')
                fixes_count += 1

        # Check and fix slide 17 in discriminant
        if fname == "discriminant-data.js" and s['slide_number'] == 17:
            for step in s.get('math_breakdown', {}).get('steps', []):
                exp = step.get('explanation', '')
                if '\x0c' in exp or 'g_k =' in exp:
                    exp_fixed = exp.replace('\x0c', '\\f')
                    exp_fixed = re.sub(r'g_k = \\frac\{1\}\{n_k\}\\sum_\{i=1\}\^\{n_k\} x_\{ik\}', r'$g_k = \\frac{1}{n_k}\\sum_{i=1}^{n_k} x_{ik}$', exp_fixed)
                    step['explanation'] = exp_fixed
                    fixes_count += 1
                    print(f"Fixed form feed / latex in {fname} Slide 17 Step {step['step_num']}")

        # Check and fix slide 15 in classification
        if fname == "classification-data.js" and s['slide_number'] == 15:
            sl = s.get('slow_learner_corner', {})
            pe = sl.get('plain_explanation', '')
            if ' rg\\max' in pe or '\a' in pe or 'rg\\max' in pe:
                pe_fixed = pe.replace('\a', 'a').replace(' rg\\max', '$\\arg\\max$').replace('rg\\max', '$\\arg\\max$')
                sl['plain_explanation'] = pe_fixed
                fixes_count += 1
                print(f"Fixed argmax in {fname} Slide 15 plain_explanation")

        # General pass: wrap naked original_form in $ ... $
        mb = s.get('math_breakdown')
        if mb and mb.get('original_form'):
            orig = mb['original_form'].strip()
            if not orig.startswith('$') and ('\\' in orig or '=' in orig):
                mb['original_form'] = f"${orig}$"
                fixes_count += 1

        # General pass: fix unescaped control chars in all fields
        def sanitize_obj(obj):
            nonlocal fixes_count
            if isinstance(obj, str):
                new_str = obj
                if '\x0c' in new_str:
                    new_str = new_str.replace('\x0c', '\\f')
                    fixes_count += 1
                if '\a' in new_str:
                    new_str = new_str.replace('\a', 'a')
                    fixes_count += 1
                # Replace common naked LaTeX in lecturer voice or titles
                return new_str
            elif isinstance(obj, dict):
                return {k: sanitize_obj(v) for k, v in obj.items()}
            elif isinstance(obj, list):
                return [sanitize_obj(i) for i in obj]
            return obj

        s = sanitize_obj(s)

    # Wrap specific naked latex words in $ ... $ in lecturer voice
    for s in data:
        # Wrap obvious math tokens outside $...$
        def wrap_math_tokens(text):
            if not text:
                return text
            # List of patterns to safely wrap when outside $...$
            replacements = [
                (r'(?<!\$)\\mathcal\{N\}\(\\mu_k,\s*\\Sigma_k\)(?!\$)', r'$\\mathcal{N}(\\mu_k, \\Sigma_k)$'),
                (r'(?<!\$)\\Sigma_k(?!\$)', r'$\\Sigma_k$'),
                (r'(?<!\$)\\Sigma(?!\$)', r'$\\Sigma$'),
                (r'(?<!\$)\\mu_k(?!\$)', r'$\\mu_k$'),
                (r'(?<!\$)\\pi_k(?!\$)', r'$\\pi_k$'),
                (r'(?<!\$)\\delta_k\(x\)(?!\$)', r'$\\delta_k(x)$'),
                (r'(?<!\$)\\Lambda(?!\$)', r'$\\Lambda$'),
                (r'(?<!\$)\\lambda_k(?!\$)', r'$\\lambda_k$'),
                (r'(?<!\$)\\lambda_l(?!\$)', r'$\\lambda_l$'),
                (r'(?<!\$)\\bar\{x\}_k(?!\$)', r'$\\bar{x}_k$'),
                (r'(?<!\$)\\bar\{x\}(?!\$)', r'$\\bar{x}$'),
                (r'(?<!\$)\\hat\{x\}_i(?!\$)', r'$\\hat{x}_i$'),
            ]
            res = text
            for pat, repl in replacements:
                res = re.sub(pat, repl, res)
            return res

        s['lecturer_voice'] = wrap_math_tokens(s.get('lecturer_voice', ''))
        if s.get('title'):
            s['title'] = wrap_math_tokens(s['title'])
        if s.get('math_breakdown'):
            if s['math_breakdown'].get('formula_name'):
                s['math_breakdown']['formula_name'] = wrap_math_tokens(s['math_breakdown']['formula_name'])
            for st in s['math_breakdown'].get('steps', []):
                st['title'] = wrap_math_tokens(st.get('title', ''))
                st['explanation'] = wrap_math_tokens(st.get('explanation', ''))
        if s.get('slow_learner_corner'):
            sl = s['slow_learner_corner']
            sl['analogy'] = wrap_math_tokens(sl.get('analogy', ''))
            sl['plain_explanation'] = wrap_math_tokens(sl.get('plain_explanation', ''))
            sl['faq'] = wrap_math_tokens(sl.get('faq', ''))
        if s.get('key_takeaways'):
            s['key_takeaways'] = [wrap_math_tokens(t) for t in s['key_takeaways']]

    new_content = f"window.{varname} = {json.dumps(data, ensure_ascii=False, indent=2)};"
    fpath.write_text(new_content, encoding="utf-8")
    print(f"Updated {fname} successfully! (fixes count: {fixes_count})")

if __name__ == "__main__":
    fix_latex_file("pca-data.js", "PCA_DATA")
    fix_latex_file("classification-data.js", "CLASSIFICATION_DATA")
    fix_latex_file("discriminant-data.js", "DISCRIMINANT_DATA")
