import sys
import json

sys.stdout.reconfigure(encoding='utf-8')

def summarize_slides(filename, target_slides, label):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    json_text = content.split('=', 1)[1].strip().rstrip(';')
    slides = json.loads(json_text)
    print(f"\n==================== {label} ====================")
    for s in slides:
        num = s['slide_number']
        if num in target_slides:
            title = s.get('title', '')
            math = s.get('math_breakdown', {})
            formula = math.get('formula_name', 'None')
            orig = math.get('original_form', '')
            steps = math.get('steps', [])
            intuition = s.get('slow_learner_corner', {})
            print(f"\n[Slide {num}] {title}")
            print(f"  Formula: {formula} | Original: {orig}")
            print(f"  Current Steps Count: {len(steps)}")
            for idx, st in enumerate(steps, 1):
                print(f"    Step {idx}: {st.get('title', '')} | latex: {st.get('latex', '')[:50]}...")
            print(f"  Analogy: {intuition.get('analogy', '')[:60]}...")
            print(f"  Plain: {intuition.get('plain_explanation', '')[:60]}...")

if __name__ == '__main__':
    summarize_slides(
        'BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/pca-data.js',
        [15, 16, 17, 18, 25],
        'PHẦN 1: PCA (Slides 15-18, 25)'
    )
    summarize_slides(
        'BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/classification-data.js',
        [5, 9, 13, 14, 15, 16, 17],
        'PHẦN 2: CLASSIFICATION (Slides 5, 9, 13-17)'
    )
    summarize_slides(
        'BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js',
        list(range(15, 25)) + list(range(42, 45)) + list(range(48, 59)),
        'PHẦN 3: DISCRIMINANT ANALYSIS (Slides 15-24, 42-44, 48-58)'
    )
