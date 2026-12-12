import json, sys
sys.stdout.reconfigure(encoding='utf-8')

def print_slide_details(filename, target_nums):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    data = json.loads(content.split('=', 1)[1].strip().rstrip(';'))
    for s in data:
        if s['slide_number'] in target_nums:
            print(f"=== SLIDE {s['slide_number']}: {s['title']} ===")
            print(f"LECTURER VOICE: {s.get('lecturer_voice')}\n")
            mb = s.get('math_breakdown', {})
            print(f"MATH: {mb.get('formula_name')} | Orig: {mb.get('original_form')}")
            for st in mb.get('steps', []):
                print(f"  Step {st.get('step_num')}: {st.get('title')}")
                print(f"    latex: {st.get('latex')}")
                print(f"    exp: {st.get('explanation')}")
            sl = s.get('slow_learner_corner', {})
            print(f"ANALOGY: {sl.get('analogy')}")
            print(f"PLAIN: {sl.get('plain_explanation')}")
            print(f"FAQ: {sl.get('faq')}\n")

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'pca'
    if mode == 'pca':
        print_slide_details('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/pca-data.js', [15, 16, 17, 18, 25])
    elif mode == 'cls':
        print_slide_details('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/classification-data.js', [5, 9, 13, 14, 15, 16, 17])
    elif mode == 'disc1':
        print_slide_details('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js', list(range(15, 25)))
    elif mode == 'disc2':
        print_slide_details('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js', [42, 43, 44] + list(range(48, 59)))
