Tôi đã tạo xong bản slide tham khảo mới tại presentation/slide/main_v2_tree_focus.pdf (43 trang, giữ
nguyên màu nhận diện, khung template, các slide công thức, bảng thực nghiệm, hàm mất mát và kết luận để
vừa đúng thời lượng trình bày ~10 phút).

1. 3 hình vẽ lại bằng tiếng Việt đã lưu trong presentation/image
   • img10_feature_transformer_vn (.svg & .png): Sơ đồ 4 khối FC–BN–GLU (Shared + Step-dependent) kèm giải
   thích vai trò "học ngưỡng chia mềm khả vi trên cột đã chọn".
   • img11_attentive_transformer_vn (.svg & .png): Sơ đồ a[i-1] → FC → BN → (⊙ Prior P[i-1]) → Sparsemax →
   Mask M[i] kèm vòng phản hồi cập nhật P[i].
   • img12_decoder_architecture_vn (.svg & .png): Sơ đồ Masked input → Encoder → Decoder (Step 1, Step 2, ..
   .) → (+) → Đặc trưng tái tạo.
2. Cấu trúc thay đổi trong presentation/slide/main_v2_tree_focus.pdf (43 trang)

• Phần 1 (Mở đầu theo trục Decision Tree → TabNet):
• Giữ Slides 1–5; thêm Trang 6 (img01_decision_tree_example) minh họa cây quyết định rẽ nhánh cứng
không khả vi.
• Trang 7 (thay hình paper trên Slide 6 cũ): Dùng img03_tree_vs_tabnet_mapping đối chiếu 1–1 Decision
Tree vs TabNet.
• Phần 2.1 (Encoder — Giữ 1 sơ đồ gốc đối chiếu, bỏ 5 slide lặp):
• Giữ Trang 12 (Encoder cho dự đoán có giám sát — 1 sơ đồ kiến trúc tổng quan duy nhất từ paper để
đối chiếu).
• Thêm Trang 13 (img02_tabnet_tree_analogy_flow): Quy đổi sơ đồ trên thành Bước 1 ≈ Tầng cây 1, Bước
2 ≈ Tầng cây 2.
• Loại bỏ 5 slide lặp lại hình Encoder gốc chỉ để tô khung (Slide 13, 16, 20, 22, 24 cũ).
• Trang 15 & 16: Thay Slide 14 bằng img10_feature_transformer_vn và thêm img07_glu_gate_mechanism
(minh họa số cổng GLU).
• Trang 18: Thay Slide 17 bằng img11_attentive_transformer_vn.
• Trang 20 & 22: Thêm img05_softmax_vs_sparsemax sau công thức Sparsemax và
img06_prior_scales_mechanism sau công thức Prior scales.
• Trang 25: Thêm img04_concrete_sample_step1_step2 chạy tay toàn bộ 1 mẫu Adult Census sau công thức
M_agg.
• Trang 26: Thay ảnh Syn4 đen trắng ở Slide 25 cũ bằng img08_local_heatmap_samples.
• Phần 2.2, Phần 3 & Phần 4 (Trang 27–43):
• Trang 34 & 35: Thay 2 hình paper ở Slide 33–34 bằng img12_decoder_architecture_vn và
img09_self_supervised_pipeline.
• Toàn bộ bảng thực nghiệm (Trang 27–32, 36), Hàm mất mát (Trang 37–40) và Kết luận (Trang 41–43) giữ
nguyên như bản gốc để đảm bảo đúng cấu trúc nhóm đã chốt.
