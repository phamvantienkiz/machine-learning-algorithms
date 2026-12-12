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
        # Check title
        # Check lecturer_voice
        # Check math steps explanations
        steps = s.get('math_breakdown', {}).get('steps', [])
        for step in steps:
            exp = step.get('explanation', '')
            inline_maths = re.findall(r'\$([^\$]+)\$', exp)
            for im in inline_maths:
                if len(im) > 80:
                    print(f"[{fname}] Slide {s['slide_number']} Step {step.get('step_num')} LONG INLINE MATH: len={len(im)}")
                    print(f"   ${im}$")
        # Check slow learner
        sl = s.get('slow_learner_corner', {})
        for field in ['plain_explanation', 'analogy', 'faq']:
            val = sl.get(field, '')
            inline_maths = re.findall(r'\$([^\$]+)\$', val)
            for im in inline_maths:
                if len(im) > 80:
                    print(f"[{fname}] Slide {s['slide_number']} {field} LONG INLINE MATH: len={len(im)}")
                    print(f"   ${im}$")
