import os
import pypdf
import sys

# Ensure UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

paper_dir = r"presentation\paper"

files = [
    "AIO2025_GradientVanishing.pdf",
    "Attention_Is_All_You_Need-1706.03762v7.pdf",
    "Batch_Normalization-Accelerating_Deep_Network_Training_by-Reducing_Internal_Covariate_Shift-1502.03167v3.pdf",
    "Deep Learning_Computer Vision_NLP.pdf",
    "GRADIENT_DESCENT_PROVABLY_OPTIMIZES-OVER-PARAMETERIZED_NEURAL_NETWORKS-1810.02054v2.pdf",
    "Induction_of_Decision_Trees.pdf",
    "Multilayer_perceptron_and_neural_networks.pdf",
    "Self-Supervised_Representation_Learning-Introduction_Advances_and_Challenges-2110.09327v1.pdf",
    "XGBoos_BA_Scalable_Tree_Boosting_System-1603.02754v3.pdf"
]

print("=== INSPECTING PAPERS ===")
for fname in files:
    fpath = os.path.join(paper_dir, fname)
    if not os.path.exists(fpath):
        print(f"NOT FOUND: {fname}")
        continue
    try:
        reader = pypdf.PdfReader(fpath)
        num_pages = len(reader.pages)
        print(f"\n--- {fname} (Pages: {num_pages}) ---")
        # Extract first 1-2 pages text snippet
        text_snip = ""
        for p in range(min(2, num_pages)):
            t = reader.pages[p].extract_text() or ""
            text_snip += t[:300] + "\n"
        print("Snippet:", text_snip.replace("\n", " ")[:350])
    except Exception as e:
        print(f"Error reading {fname}: {e}")
