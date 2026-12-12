# -*- coding: utf-8 -*-
import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

datasets = [
    ('pca-data.js', 'PCA_DATA'),
    ('classification-data.js', 'CLASSIFICATION_DATA'),
    ('discriminant-data.js', 'DISCRIMINANT_DATA')
]

for fname, varname in datasets:
    path = f'BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/{fname}'
    data = json.loads(re.search(r'\[[\s\S]*\]', open(path, encoding='utf-8').read()).group(0))
    for s in data:
        steps = s.get('math_breakdown', {}).get('steps', [])
        for step in steps:
            ltx = step.get('latex', '')
            if len(ltx) > 120 or r'\begin{array}' in ltx or r'\begin{cases}' in ltx:
                print(f"[{fname}] Slide {s['slide_number']} Step {step.get('step_num')}: length={len(ltx)}")
                print(f"   Formula: {ltx[:100]}...")
