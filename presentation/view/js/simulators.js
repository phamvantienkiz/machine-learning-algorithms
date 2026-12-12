/**
 * SIMULATORS.JS — Toy Dataset Arithmetic Trace & Sparsity Calculator
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 */

(function() {
    'use strict';

    // 1. Consistent Toy Dataset (6 Customers, 5 Features)
    const toyCustomers = [
        { id: 1, name: 'Khách hàng C1 (Nguyễn Văn A)', age: 24, income: 15, credit: 620, debt: 80, term: 12, label: 0, desc: 'Thu nhập thấp, nợ cao -> Từ chối' },
        { id: 2, name: 'Khách hàng C2 (Trần Thị B)', age: 35, income: 45, credit: 750, debt: 20, term: 24, label: 1, desc: 'Thu nhập cao, nợ thấp -> Duyệt' },
        { id: 3, name: 'Khách hàng C3 (Lê Văn C)', age: 42, income: 60, credit: 790, debt: 10, term: 36, label: 1, desc: 'Tín dụng xuất sắc -> Duyệt' },
        { id: 4, name: 'Khách hàng C4 (Phạm Thị D)', age: 22, income: 12, credit: 580, debt: 120, term: 12, label: 0, desc: 'Nợ quá tải -> Từ chối' },
        { id: 5, name: 'Khách hàng C5 (Hoàng Văn E)', age: 29, income: 32, credit: 710, debt: 40, term: 24, label: 1, desc: 'Tài chính ổn định -> Duyệt' },
        { id: 6, name: 'Khách hàng C6 (Đỗ Thị F)', age: 55, income: 25, credit: 640, debt: 90, term: 12, label: 0, desc: 'Điểm tín dụng trung bình, nợ lớn -> Từ chối' }
    ];

    // Mathematical masks for 3 decision steps
    // Features: [X1: Tuổi, X2: Thu nhập, X3: Điểm tín dụng, X4: Khoản nợ, X5: Kỳ hạn]
    const stepMaskTemplates = [
        // Step 1: Chú ý vào Khả năng trả nợ (Thu nhập X2, Nợ X4)
        [0.0, 0.65, 0.0, 0.35, 0.0],
        // Step 2: Chú ý vào Uy tín lịch sử (Điểm tín dụng X3)
        [0.0, 0.0, 0.88, 0.0, 0.12],
        // Step 3: Chú ý vào Hồ sơ nhân khẩu & Thời hạn (Tuổi X1, Kỳ hạn X5)
        [0.72, 0.0, 0.0, 0.0, 0.28]
    ];

    let currentCustomerId = 1;
    let currentStep = 1;
    let currentGamma = 1.3;

    window.setToyCustomer = function(id) {
        currentCustomerId = id;
        document.querySelectorAll('.toy-cust-btn').forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.getAttribute('data-cust-id')) === id);
        });
        updateToySimulation();
    };

    window.setToyStep = function(step) {
        currentStep = step;
        document.querySelectorAll('.toy-step-btn').forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.getAttribute('data-step-id')) === step);
        });
        updateToySimulation();
    };

    window.updateGamma = function(val) {
        currentGamma = parseFloat(val);
        const label = document.getElementById('gamma-val-label');
        if (label) label.innerText = currentGamma.toFixed(2);
        updateToySimulation();
    };

    function computeSparsemax(logits) {
        // Implementation of 1D Euclidean projection onto probability simplex
        const sorted = [...logits].sort((a, b) => b - a);
        let cumsum = 0;
        let rho = 0;
        for (let i = 0; i < sorted.length; i++) {
            cumsum += sorted[i];
            if (sorted[i] - (cumsum - 1) / (i + 1) > 0) {
                rho = i + 1;
            }
        }
        let tauSum = 0;
        for (let i = 0; i < rho; i++) {
            tauSum += sorted[i];
        }
        const tau = (tauSum - 1) / rho;
        return logits.map(v => Math.max(0, v - tau));
    }

    function updateToySimulation() {
        const cust = toyCustomers.find(c => c.id === currentCustomerId) || toyCustomers[0];
        const container = document.getElementById('toy-sim-output');
        if (!container) return;

        // Step 1:
        const m1 = stepMaskTemplates[0];
        // Prior scale after Step 1: P[1] = gamma - M[1]
        const p1 = m1.map(v => Math.max(0, currentGamma - v));

        // Step 2:
        const m2 = stepMaskTemplates[1];
        // Prior scale after Step 2: P[2] = (gamma - M[2]) * P[1]
        const p2 = m2.map((v, i) => Math.max(0, currentGamma - v) * p1[i]);

        // Step 3:
        const m3 = stepMaskTemplates[2];

        // Step contributions eta[i] (sum of ReLU(d[i]))
        // For approved customers, eta is higher in step 1 & 2; for rejected, eta is high in debt step
        const isApproved = cust.label === 1;
        const eta = isApproved ? [2.4, 3.1, 1.2] : [3.5, 1.1, 2.0];
        const totalEta = eta[0] + eta[1] + eta[2];

        // Aggregate mask Magg = sum(eta[i] * M[i]) / totalEta
        const magg = [0, 1, 2, 3, 4].map(j => {
            const sumVal = (eta[0] * m1[j] + eta[1] * m2[j] + eta[2] * m3[j]) / totalEta;
            return Math.round(sumVal * 1000) / 1000;
        });

        const featureNames = [
            'Tuổi ($X_1$)', 
            'Thu nhập ($X_2$)', 
            'Điểm tín dụng ($X_3$)', 
            'Khoản nợ ($X_4$)', 
            'Kỳ hạn ($X_5$)'
        ];

        let html = `
            <div style="margin-bottom: 20px; padding: 14px 18px; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border-card); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <h4 style="margin: 0; font-size: 1.05rem; color: var(--text-primary);">${cust.name}</h4>
                    <p style="margin: 4px 0 0 0; font-size: 0.85rem; color: var(--text-secondary);">${cust.desc}</p>
                </div>
                <div>
                    <span class="card-badge" style="background: ${isApproved ? 'rgba(31, 166, 58, 0.15)' : 'rgba(229, 72, 61, 0.15)'}; color: ${isApproved ? 'var(--data-4)' : 'var(--data-alert)'}; font-size: 0.84rem; font-weight: 700;">
                        ${isApproved ? '✅ Nhãn: DUYỆT VAY (Class 1)' : '❌ Nhãn: TỪ CHỐI (Class 0)'}
                    </span>
                </div>
            </div>
        `;

        if (currentStep === 1) {
            html += `
                <div class="callout tip">
                    💡 <strong>Bước Quyết Định 1:</strong> Khởi tạo $P[0] = [1, 1, 1, 1, 1]$. Mô hình tập trung vào <strong>Khả năng tài chính cốt lõi</strong>: Thu nhập ($X_2$) và Khoản nợ ($X_4$). Nhờ Sparsemax, 3 đặc trưng còn lại bị triệt tiêu về đúng $0.00$.
                </div>
                <div class="table-container">
                    <table class="toy-matrix-table">
                        <thead>
                            <tr>
                                <th>Đặc trưng $j$</th>
                                <th>Giá trị thực tế</th>
                                <th>Thang đo trước $P[0]$</th>
                                <th>Mặt nạ $M[1]$ (Sparsemax)</th>
                                <th>Cập nhật $P[1] = \\gamma - M[1]$</th>
                                <th>Trạng thái chọn</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${featureNames.map((name, j) => `
                                <tr>
                                    <td><strong>${name}</strong></td>
                                    <td>${j===0?cust.age:j===1?cust.income+' tr':j===2?cust.credit:j===3?cust.debt+' tr':cust.term+' th'}</td>
                                    <td>1.000</td>
                                    <td class="${m1[j]>0?'cell-highlight-active':'cell-highlight-zero'}">${m1[j].toFixed(3)}</td>
                                    <td>${p1[j].toFixed(3)}</td>
                                    <td>${m1[j]>0?'<span style="color: var(--data-1); font-weight: 600;">Được chọn (Active)</span>':'<span style="color: var(--text-tertiary);">Bỏ qua (Zeroed)</span>'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else if (currentStep === 2) {
            html += `
                <div class="callout tip">
                    💡 <strong>Bước Quyết Định 2:</strong> Nhận thang đo ưu tiên $P[1]$ từ bước 1. Do Thu nhập và Khoản nợ đã bị trừ đi ở $P[1]$, mô hình chuyển sự chú ý sang <strong>Lịch sử tín dụng</strong> ($X_3$: ${m2[2].toFixed(3)}).
                </div>
                <div class="table-container">
                    <table class="toy-matrix-table">
                        <thead>
                            <tr>
                                <th>Đặc trưng $j$</th>
                                <th>Giá trị thực tế</th>
                                <th>Thang đo trước $P[1]$</th>
                                <th>Mặt nạ $M[2]$ (Sparsemax)</th>
                                <th>Cập nhật $P[2] = (\\gamma - M[2])P[1]$</th>
                                <th>Trạng thái chọn</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${featureNames.map((name, j) => `
                                <tr>
                                    <td><strong>${name}</strong></td>
                                    <td>${j===0?cust.age:j===1?cust.income+' tr':j===2?cust.credit:j===3?cust.debt+' tr':cust.term+' th'}</td>
                                    <td>${p1[j].toFixed(3)}</td>
                                    <td class="${m2[j]>0?'cell-highlight-active':'cell-highlight-zero'}">${m2[j].toFixed(3)}</td>
                                    <td>${p2[j].toFixed(3)}</td>
                                    <td>${m2[j]>0?'<span style="color: var(--data-2); font-weight: 600;">Được chọn (Active)</span>':'<span style="color: var(--text-tertiary);">Bỏ qua (Zeroed)</span>'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else if (currentStep === 3) {
            html += `
                <div class="callout tip">
                    💡 <strong>Bước Quyết Định 3:</strong> Mô hình hoàn tất vòng lặp bằng việc phân tích <strong>Tuổi và Kỳ hạn vay</strong> ($X_1, X_5$) để tinh chỉnh rủi ro nhân khẩu học cuối cùng.
                </div>
                <div class="table-container">
                    <table class="toy-matrix-table">
                        <thead>
                            <tr>
                                <th>Đặc trưng $j$</th>
                                <th>Giá trị thực tế</th>
                                <th>Thang đo trước $P[2]$</th>
                                <th>Mặt nạ $M[3]$ (Sparsemax)</th>
                                <th>Trọng số đóng góp $\\eta[3]$</th>
                                <th>Trạng thái chọn</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${featureNames.map((name, j) => `
                                <tr>
                                    <td><strong>${name}</strong></td>
                                    <td>${j===0?cust.age:j===1?cust.income+' tr':j===2?cust.credit:j===3?cust.debt+' tr':cust.term+' th'}</td>
                                    <td>${p2[j].toFixed(3)}</td>
                                    <td class="${m3[j]>0?'cell-highlight-active':'cell-highlight-zero'}">${m3[j].toFixed(3)}</td>
                                    <td>${eta[2].toFixed(1)}</td>
                                    <td>${m3[j]>0?'<span style="color: var(--data-3); font-weight: 600;">Được chọn (Active)</span>':'<span style="color: var(--text-tertiary);">Bỏ qua (Zeroed)</span>'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else {
            // Ensemble All Steps & Aggregated Mask Magg
            html += `
                <div class="callout intuition">
                    🌱 <strong>Tổng Hợp Toàn Bộ 3 Bước Quyết Định (Instance-Level Attribution):</strong> Từng bước đóng góp vector $d[i]$ với trọng số $\\eta[i]$. Mặt nạ tổng hợp $M_{agg}$ cho ta biết chính xác tỷ trọng giải thích cho quyết định đối với khách hàng này!
                </div>
                <div class="table-container">
                    <table class="toy-matrix-table">
                        <thead>
                            <tr>
                                <th>Đặc trưng $j$</th>
                                <th>Bước 1 $M[1]$ ($\\eta_1=${eta[0]}$)</th>
                                <th>Bước 2 $M[2]$ ($\\eta_2=${eta[1]}$)</th>
                                <th>Bước 3 $M[3]$ ($\\eta_3=${eta[2]}$)</th>
                                <th>Mặt nạ tổng hợp $M_{agg}$</th>
                                <th>Mức độ quan trọng (%)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${featureNames.map((name, j) => {
                                const pct = (magg[j] * 100).toFixed(1);
                                return `
                                    <tr>
                                        <td><strong>${name}</strong></td>
                                        <td>${m1[j].toFixed(3)}</td>
                                        <td>${m2[j].toFixed(3)}</td>
                                        <td>${m3[j].toFixed(3)}</td>
                                        <td class="cell-highlight-active" style="font-weight: 700;">${magg[j].toFixed(3)}</td>
                                        <td>
                                            <div style="display: flex; align-items: center; gap: 8px;">
                                                <div style="flex: 1; height: 6px; background: var(--border-card); border-radius: 3px; overflow: hidden;">
                                                    <div style="width: ${pct}%; height: 100%; background: var(--data-1);"></div>
                                                </div>
                                                <span style="min-width: 45px; font-weight: 600;">${pct}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        container.innerHTML = html;

        // Math re-render
        if (window.renderMathInElement) {
            window.renderMathInElement(container, {
                delimiters: [
                    {left: '$$', right: '$$', display: true},
                    {left: '$', right: '$', display: false}
                ],
                throwOnError: false
            });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        updateToySimulation();
    });
})();
