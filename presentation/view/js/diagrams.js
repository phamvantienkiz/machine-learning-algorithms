/**
 * DIAGRAMS.JS — Interactive Architecture Flow & Component Inspector
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 */

(function() {
    'use strict';

    const componentInfo = {
        'input': {
            title: '1. Dữ liệu Đầu vào (Raw Features) & Batch Normalization',
            badge: 'Input Flow',
            color: 'var(--data-1)',
            formula: 'f \\in \\mathbb{R}^{B \\times D}',
            content: `
                <p><strong>Bản chất:</strong> Nhận $D$ đặc trưng ban đầu từ tập dữ liệu bảng (ví dụ: tuổi, thu nhập, điểm tín dụng). Các đặc trưng dạng số (numerical) được giữ nguyên, đặc trưng phân loại (categorical) được ánh xạ qua bảng nhúng (trainable embeddings).</p>
                <p><strong>Cơ chế chuẩn hóa:</strong> TabNet không chuẩn hóa toàn cục mà áp dụng <code>Batch Normalization (BN)</code> chuẩn ngay tại đầu vào để ổn định thang đo mà không làm mất thông tin phương sai mẫu.</p>
                <div class="callout intuition" style="margin: 10px 0;">
                    🌱 <strong>Góc người học chậm:</strong> Thay vì phải chuẩn hóa Min-Max hay Z-score thủ công ngoài file Excel, TabNet tự cân chỉnh dải giá trị ngay trong tầng nơ-ron đầu tiên!
                </div>
            `
        },
        'attentive': {
            title: '2. Khối Biến Đổi Chú Ý (Attentive Transformer)',
            badge: 'Sparse Feature Selector',
            color: 'var(--data-2)',
            formula: 'M[i] = \\text{sparsemax}\\Big( P[i-1] \\cdot h_i(a[i-1]) \\Big)',
            content: `
                <p><strong>Nhiệm vụ:</strong> Quyết định xem ở bước thứ $i$, mô hình nên "chú ý" (focus) vào đặc trưng nào và "bỏ qua" hoàn toàn đặc trưng nào.</p>
                <p><strong>Nguyên lý:</strong> Dựa trên thông tin đã xử lý từ bước trước $a[i-1]$, đi qua tầng tuyến tính $h_i$ (FC + GBN), sau đó nhân phần tử với <em>Thang đo ưu tiên</em> $P[i-1]$ và đưa qua hàm <code>sparsemax</code>.</p>
                <p><strong>Điểm đắt giá:</strong> Hàm <code>sparsemax</code> chiếu Euclidean lên đơn giải xác suất, ép đại đa số các trọng số về <strong>đúng số 0 tuyệt đối</strong>, chỉ giữ lại vài đặc trưng cốt lõi!</p>
            `
        },
        'mask': {
            title: '3. Mặt Nạ Đặc Trưng Thưa (Feature Masking)',
            badge: 'Sparse Multiplicative Gate',
            color: 'var(--data-3)',
            formula: 'f_{selected}[i] = M[i] \\odot f, \\quad \\sum_{j=1}^D M_{b,j}[i] = 1',
            content: `
                <p><strong>Bản chất:</strong> Nhân ma trận theo từng phần tử (Hadamard product $\\odot$) giữa mặt nạ $M[i]$ và dữ liệu gốc $f$.</p>
                <p><strong>Ý nghĩa:</strong> Những cột đặc trưng có trọng số $M_{b,j}[i] = 0$ sẽ bị triệt tiêu hoàn toàn thành 0. Dung lượng học của mạng ở bước này chỉ tập trung phân tích 1 hoặc 2 đặc trưng quan trọng nhất.</p>
                <div class="callout tip" style="margin: 10px 0;">
                    💡 <strong>Cơ chế Instance-wise:</strong> Mỗi dòng khách hàng $b$ sẽ có mặt nạ $M_{b}[i]$ khác nhau! Người trẻ thì mô hình chú ý đến Thu nhập, người già thì chú ý đến Bệnh án.
                </div>
            `
        },
        'feature-trans': {
            title: '4. Khối Biến Đổi Đặc Trưng (Feature Transformer)',
            badge: 'Nonlinear Reasoning Engine',
            color: 'var(--data-1)',
            formula: 'x_{layer} = \\big( \\text{FC} \\to \\text{GBN} \\to \\text{GLU} \\big) + x_{prev} \\times \\sqrt{0.5}',
            content: `
                <p><strong>Cấu trúc 4 tầng:</strong></p>
                <ul>
                    <li><strong>2 Tầng Dùng Chung (Shared Layers):</strong> Giữ nguyên trọng số qua mọi bước quyết định $i=1 \\dots N_{steps}$, giúp học các tương tác đặc trưng chung toàn cục.</li>
                    <li><strong>2 Tầng Độc Lập Bước (Step-dependent Layers):</strong> Trọng số riêng cho từng bước $i$, giúp đào sâu vào bài toán con cục bộ.</li>
                </ul>
                <p><strong>Các kỹ thuật nơ-ron tiên tiến:</strong> Kích hoạt <code>GLU (Gated Linear Unit)</code> kiểm soát luồng thông tin phi tuyến, <code>Ghost Batch Normalization (GBN)</code> chống overfit khi batch size lớn, và kết nối tắt chuẩn hóa phần dư nhân $\\sqrt{0.5}$ bảo toàn phương sai sóng lan truyền.</p>
            `
        },
        'split': {
            title: '5. Khối Phân Tách Biểu Diễn (Split Block)',
            badge: 'Dual Branch Split',
            color: 'var(--data-4)',
            formula: '[d[i], a[i]] = \\text{Split}\\big( \\text{FeatureTransformer}(f_{selected}[i]) \\big)',
            content: `
                <p><strong>Bản chất:</strong> Đầu ra của Feature Transformer có chiều rộng $N_d + N_a$. Khối Split chia đôi vector này:</p>
                <ul>
                    <li><strong>Nhánh $d[i] \\in \\mathbb{R}^{B \\times N_d}$ (Decision):</strong> Đi qua hàm ReLU để chuẩn bị đóng góp vào kết quả phân loại/hồi quy cuối cùng.</li>
                    <li><strong>Nhánh $a[i] \\in \\mathbb{R}^{B \\times N_a}$ (Attention Context):</strong> Truyền tín hiệu cho khối Attentive Transformer ở bước kế tiếp $i+1$, thông báo: <em>"Tôi đã học xong các đặc trưng này rồi, bước sau hãy chọn đặc trưng khác đi nhé!"</em></li>
                </ul>
            `
        },
        'prior': {
            title: '6. Thang Đo Ưu Tiên & Điều Tiết Tái Sử Dụng (Prior Scale)',
            badge: 'Feature Reuse Regulator',
            color: 'var(--data-3)',
            formula: 'P[i] = \\prod_{j=1}^i (\\gamma - M[j]) = (\\gamma - M[i]) \\odot P[i-1]',
            content: `
                <p><strong>Mục đích:</strong> Ngăn chặn việc một đặc trưng bị lạm dụng, chọn đi chọn lại ở tất cả các bước, gây lãng phí dung lượng mô hình.</p>
                <p><strong>Tham số thư giãn $\\gamma$ (Relaxation Parameter):</strong></p>
                <ul>
                    <li>Nếu $\\gamma = 1.0$: Một đặc trưng một khi đã được dùng hết cỡ ($M_j = 1$) thì $P_j[i] = 0$, vĩnh viễn không bao giờ được chọn lại ở các bước sau!</li>
                    <li>Nếu $\\gamma > 1.0$ (thường chọn $1.3 - 2.0$): Mô hình được phép linh hoạt tái sử dụng lại đặc trưng đó nếu nó thực sự có tính then chốt.</li>
                </ul>
            `
        },
        'agg': {
            title: '7. Tổng Hợp Quyết Định Cuối Cùng & Giải Thích Toàn Cục',
            badge: 'Final Ensemble Aggregation',
            color: 'var(--data-4)',
            formula: 'd_{out} = \\sum_{i=1}^{N_{steps}} \\text{ReLU}(d[i]), \\quad \\hat{y} = W_{final} d_{out}',
            content: `
                <p><strong>Cơ chế Ensemble mô phỏng Rừng cây (Tree Ensemble):</strong> Thay vì dùng một mạng nơ-ron khổng lồ duy nhất, TabNet cộng dồn đóng góp $d[i]$ của $N_{steps}$ bước tương tự như cách Gradient Boosting cộng dồn các cây con!</p>
                <p><strong>Mặt nạ giải thích tổng hợp ($M_{agg}$):</strong></p>
                <p>$$M_{agg} = \\frac{\\sum_{i=1}^{N_{steps}} \\eta_b[i] M_{b,j}[i]}{\\sum_{j=1}^D \\sum_{i=1}^{N_{steps}} \\eta_b[i] M_{b,j}[i]}, \\quad \\text{với } \\eta_b[i] = \\sum_{c=1}^{N_d} \\text{ReLU}(d_{b,c}[i])$$</p>
                <p>Chính công thức này sinh ra ma trận biểu đồ nhiệt (Heatmap) chỉ rõ từng đặc trưng đã đóng góp bao nhiêu phần trăm vào quyết định của mô hình!</p>
            `
        }
    };

    window.selectDiagramNode = function(key) {
        const info = componentInfo[key];
        if (!info) return;

        // Highlight selected node
        document.querySelectorAll('.arch-submodule').forEach(el => el.classList.remove('active-node-border'));
        const targetBtn = document.querySelector(`[data-diagram-key="${key}"]`);
        if (targetBtn) targetBtn.classList.add('active-node-border');

        const displayBox = document.getElementById('diagram-inspector-box');
        if (!displayBox) return;

        displayBox.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
                <h4 style="font-size: 1.12rem; font-weight: 700; color: var(--text-primary); margin: 0;">${info.title}</h4>
                <span class="card-badge" style="border-color: ${info.color}; color: ${info.color}; font-weight: 700;">${info.badge}</span>
            </div>
            <div style="background: var(--bg-card); padding: 12px 18px; border-radius: var(--radius-sm); border: 1px solid var(--border-card); margin-bottom: 14px; font-family: var(--font-mono); font-size: 1.05rem; color: var(--text-primary); text-align: center;">
                $$${info.formula}$$
            </div>
            <div style="color: var(--text-secondary); line-height: 1.8;">
                ${info.content}
            </div>
        `;

        // Trigger KaTeX render
        if (window.renderMathInElement) {
            window.renderMathInElement(displayBox, {
                delimiters: [
                    {left: '$$', right: '$$', display: true},
                    {left: '$', right: '$', display: false}
                ],
                throwOnError: false
            });
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        // Initial render with attentive block
        window.selectDiagramNode('attentive');
    });
})();
