/**
 * VIDEO-MONITOR.JS — 3Blue1Brown Inspired Animated Whiteboard Engine
 * Master Explainer of Feature Transformer, GLU & Decision Aggregation
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 */

(function () {
    'use strict';

    // =========================================================================
    // 1. TIMELINE CONFIGURATION: 18 CONTINUOUS PEDAGOGICAL STEPS (360 SECONDS)
    // =========================================================================
    const TOTAL_DURATION = 360; // 20s per step

    const STEPS = [
        {
            index: 1,
            title: "01. Bức Tranh Tổng Thể: Feature Transformer Đứng Ở Đâu?",
            shortTitle: "1. Vị Trí Tổng Thể",
            duration: 20,
            badge: "OVERVIEW PIPELINE",
            telemetry: { input: "Bảng dữ liệu X", process: "Định vị TabNet Step", output: "Feature Transformer" },
            subtitle: "Chào em, hôm nay anh sẽ giải phẫu cho em từng chi tiết của <strong>Feature Transformer</strong> trong TabNet. Trước tiên, hãy nhìn vào vị trí của nó: sau khi Attentive Transformer tạo mặt nạ lọc bớt các thuộc tính thừa, luồng dữ liệu đã chọn lọc sẽ được đẩy thẳng vào đây để học các tương tác phi tuyến phức tạp."
        },
        {
            index: 2,
            title: "02. Đầu Vào (Input) Của Khối Là Gì?",
            shortTitle: "2. Input Tensor",
            duration: 20,
            badge: "INPUT SPECIFICATION",
            telemetry: { input: "f thô ∈ ℝ^D", process: "Hadamard M[i] ⊙ f", output: "Vector Thưa [B, D]" },
            subtitle: "Đầu vào của Feature Transformer là vector đặc trưng đã che <strong>$M[i] \odot f$</strong>, có kích thước $D$ chiều. Do được nhân với mặt nạ Sparsemax, nhiều phần tử không quan trọng đã bị triệt tiêu về đúng số 0. Nhiệm vụ của ta là biến vector thưa $D$ chiều này thành các biểu diễn ẩn giàu ngữ nghĩa."
        },
        {
            index: 3,
            title: "03. Tầng Tuyến Tính FC (D → 2H): H Là Gì? Ma Trận Trọng Số Ở Đâu Ra?",
            shortTitle: "3. Tầng FC & Ma Trận W",
            duration: 20,
            badge: "FC & WEIGHT MATRIX",
            telemetry: { input: "D Nơ-ron Đầu Vào", process: "W ∈ ℝ^{2H × D} + b", output: "2H Nơ-ron Đầu Ra" },
            subtitle: "Em thắc mắc <strong>H</strong> là gì? H là viết tắt của <em>Hidden Dimension</em> (Số chiều tiềm ẩn), một siêu tham số do kỹ sư tự chọn (ví dụ $H=8$). Tầng FC gồm $D$ nơ-ron đầu vào kết nối tới $2H$ nơ-ron đầu ra. Tập hợp tất cả trọng số của các dây nối này chính là <strong>Ma trận trọng số W</strong> kích thước $[2H \times D]$! Chiếu lên gấp đôi $2H$ để chuẩn bị chẻ đôi ở khối GLU phía sau."
        },
        {
            index: 4,
            title: "04. Ghost Batch Normalization (GBN): Chuẩn Hóa Theo Sub-Batch",
            shortTitle: "4. Ghost BN",
            duration: 20,
            badge: "SUB-BATCH NORMALIZATION",
            telemetry: { input: "Tensor [B, 2H]", process: "Virtual Batch = 32", output: "Chuẩn Hóa μ=0, σ=1" },
            subtitle: "Tín hiệu sau tầng FC sẽ đi qua <strong>Ghost Batch Normalization</strong>. Khác với BatchNorm thông thường gom cả batch lớn, Ghost BN chia batch thành các sub-batches nhỏ (ví dụ 32 mẫu) để tính mean và variance độc lập. Việc này tạo nhiễu ngẫu nhiên nhẹ, chống overfitting cực tốt trên dữ liệu bảng."
        },
        {
            index: 5,
            title: "05. Trái Tim GLU: Cắt Đôi Mảng 8 Ô Thành 2 Mảng 4 Ô",
            shortTitle: "5. Cắt Đôi Vector",
            duration: 20,
            badge: "GLU VECTOR SPLIT",
            telemetry: { input: "Vector [2H=8]", process: "torch.chunk(dim=-1)", output: "z_A [H=4] & z_B [H=4]" },
            subtitle: "Bây giờ ta bước vào cơ chế quan trọng nhất: <strong>Gated Linear Unit (GLU)</strong>. Vector 8 ô kích thước $2H$ lập tức bị nhát cắt chẻ đôi thành 2 vector dài 4 ô ($H=4$): nửa đầu gọi là $z_A$ (nhánh mang nội dung tuyến tính), nửa sau gọi là $z_B$ (nhánh điều khiển cổng van)."
        },
        {
            index: 6,
            title: "06. Nhánh Cổng: Van Sigmoid σ(z_B) Hoạt Động Ra Sao?",
            shortTitle: "6. Van Sigmoid [0, 1]",
            duration: 20,
            badge: "SIGMOID VALVE DYNAMICS",
            telemetry: { input: "Vector z_B ∈ ℝ^H", process: "σ(x) = 1 / (1 + e^-x)", output: "Gate G ∈ (0, 1)" },
            subtitle: "Nhánh $z_B$ sẽ được đưa qua hàm <strong>Sigmoid $\\sigma(z_B) = \\frac{1}{1 + e^{-z_B}}$</strong>. Hàm Sigmoid nén mọi giá trị về khoảng $(0, 1)$ như van điều áp nước: nếu $z_B = 2.5$, van mở tới $92.4\\%$ cho tín hiệu đi qua; nếu $z_B = -3.0$, van khép lại chỉ còn $4.7\\%$, chặn đứng thông tin rác."
        },
        {
            index: 7,
            title: "07. Phép Nhân Hadamard: Lọc Và Điều Áp Thông Tin Số Học",
            shortTitle: "7. Phép Nhân z_A ⊗ σ(z_B)",
            duration: 20,
            badge: "HADAMARD GATING",
            telemetry: { input: "z_A và σ(z_B)", process: "z_A ⊗ σ(z_B)", output: "Output GLU ∈ ℝ^H" },
            subtitle: "Tiếp theo, ta lấy vector dữ liệu $z_A$ nhân từng phần tử (Hadamard) với vector van cổng $\\sigma(z_B)$. Em hãy nhìn phép tính số học cụ thể trên màn hình: phần tử $4.0$ gặp van mở $0.92$ được giữ lại $3.68$; còn phần tử $10.0$ gặp van đóng $0.05$ bị dập tắt chỉ còn $0.50$!"
        },
        {
            index: 8,
            title: "08. So Sánh Toán Học: Tại Sao GLU Triệt Tiêu Dying Neurons Của ReLU?",
            shortTitle: "8. GLU vs ReLU Math",
            duration: 20,
            badge: "MATHEMATICAL PROOF",
            telemetry: { input: "Đạo hàm theo z_A", process: "∂GLU / ∂z_A = σ(z_B) > 0", output: "Zero Dying Neurons" },
            subtitle: "Hãy so sánh công thức đạo hàm: ReLU có đạo hàm bằng 0 khi âm khiến nơ-ron chết hoàn toàn. Còn GLU có đạo hàm theo $z_A$ là $\\sigma(z_B) = \\frac{1}{1 + e^{-z_B}} > 0$ với mọi số thực! Con đường gradient luôn mở thông suốt, không bao giờ bị nghẽn."
        },
        {
            index: 9,
            title: "09. Hoàn Thành Tầng 1: Output h_1 Chuyển Sang Tầng 2",
            shortTitle: "9. Output Tầng 1 (h_1)",
            duration: 20,
            badge: "LAYER 1 COMPLETION",
            telemetry: { input: "M[i] ⊙ f", process: "FC + GBN + GLU", output: "Vector h_1 ∈ ℝ^H" },
            subtitle: "Như vậy, ta vừa hoàn thành xong Tầng 1: $FC \\to GBN \\to GLU$. Đầu ra của nó là một vector biểu diễn ẩn <strong>$h_1$</strong> có kích thước $H$. Bây giờ, vector $h_1$ này sẽ được đưa sang làm đầu vào cho Tầng nơ-ron số 2."
        },
        {
            index: 10,
            title: "10. Tầng 2 & Khái Niệm Nhánh Tắt Residual",
            shortTitle: "10. Nhánh Tắt Residual",
            duration: 20,
            badge: "RESIDUAL BYPASS",
            telemetry: { input: "Vector h_1", process: "Cộng tắt h_1 + Δh_2", output: "Tín hiệu cộng dồn" },
            subtitle: "Ở Tầng 2, kiến trúc đưa vào <strong>Kết nối tắt Residual</strong>. Vector $h_1$ được chẻ làm 2 đường: một đường đi qua khối $FC \\to GBN \\to GLU$ để tạo ra phần biến thiên $\\Delta h_2$, và một đường chạy tắt vòng qua để cộng trực tiếp: $h_{\\text{mới}} = h_1 + \\Delta h_2$."
        },
        {
            index: 11,
            title: "11. Vấn Đề Toán Học: Phương Sai Bùng Nổ Sau Phép Cộng",
            shortTitle: "11. Nổ Phương Sai",
            duration: 20,
            badge: "VARIANCE DRIFT RISK",
            telemetry: { input: "Var(h_1)=1, Var(Δh)=1", process: "Var(h_1 + Δh_2) = 2.0", output: "Tăng vọt qua 4 tầng!" },
            subtitle: "Nhưng ở đây xuất hiện một cái bẫy toán học! Khi hai tín hiệu độc lập chuẩn hóa có phương sai bằng 1 cộng lại với nhau, phương sai của tổng sẽ bằng $1 + 1 = 2$. Nếu cộng liên tiếp qua 4 tầng mà không can thiệp, phương sai tăng vọt: $1 \\to 2 \\to 4 \\to 8 \\to 16$, gây nổ tín hiệu!"
        },
        {
            index: 12,
            title: "12. Bí Quyết Căn Bậc Hai 0.5 (√0.5): Kéo Phương Sai Về Đúng 1.0",
            shortTitle: "12. Chuẩn Hóa √0.5",
            duration: 20,
            badge: "ENERGY PRESERVATION",
            telemetry: { input: "Var(tổng) = 2.0", process: "Nhân hệ số √(0.5)", output: "Var = 0.5 × 2 = 1.00" },
            subtitle: "Đây chính là lý do TabNet nhân với <strong>$\\sqrt{0.5} \\approx 0.7071$</strong>! Theo tính chất phương sai $\\mathrm{Var}(c \\cdot X) = c^2 \\cdot \\mathrm{Var}(X)$, ta có $(\\sqrt{0.5})^2 \\times 2 = 0.5 \\times 2 = 1.00$! Hệ số này đóng vai trò bộ ổn áp, giữ năng lượng tín hiệu luôn cân bằng tuyệt đối qua mọi tầng sâu."
        },
        {
            index: 13,
            title: "13. So Sánh Kiến Trúc: TabNet vs MLP vs CNN",
            shortTitle: "13. TabNet vs MLP vs CNN",
            duration: 20,
            badge: "ARCHITECTURE COMPARISON",
            telemetry: { input: "MLP: Độc lập", process: "CNN: Chia sẻ không gian", output: "TabNet: 2 Shared + 2 Indep" },
            subtitle: "Hãy so sánh với MLP và CNN: MLP dùng trọng số độc lập cho từng tầng. CNN chia sẻ trọng số qua không gian ảnh 2D. Còn TabNet dùng <strong>2 tầng Shared</strong> chia sẻ trọng số qua các Decision Steps (tiết kiệm 40% bộ nhớ), kết hợp <strong>2 tầng Step-Dependent</strong> riêng biệt cho từng bước!"
        },
        {
            index: 14,
            title: "14. Khối Split: Nguồn Gốc Vector h và Cách Tách Đôi [d[i], a[i]]",
            shortTitle: "14. Khối Split [d, a]",
            duration: 20,
            badge: "DECOUPLED OUTPUTS",
            telemetry: { input: "Vector h [H=N_d+N_a]", process: "torch.split(h, [N_d, N_a])", output: "d[i] ∈ ℝ^{N_d}, a[i] ∈ ℝ^{N_a}" },
            subtitle: "Vector $h$ ở đâu ra? Nó chính là output sau khi đi hết Tầng 4 của Feature Transformer! Trong TabNet, ta đặt $H = N_d + N_a$ (ví dụ $H=8$, ta chia $N_d=4, N_a=4$). Khối Split đơn giản là lấy vector $h$ 8 ô này cắt đôi: 4 ô đầu là $d[i]$ (ra quyết định), 4 ô sau là $a[i]$ (dẫn đường chú ý)!"
        },
        {
            index: 15,
            title: "15. Đường Đi Của a[i]: Vòng Lặp Phản Hồi Sang Step [i+1]",
            shortTitle: "15. Hồi Quy a[i] → Step i+1",
            duration: 20,
            badge: "FEEDBACK HIGHWAY",
            telemetry: { input: "Vector a[i] ∈ ℝ^{N_a}", process: "Chuyển sang Step i+1", output: "Input cho Attentive Transformer" },
            subtitle: "Vector $a[i]$ không dùng để tính kết quả phân loại, mà được gửi ngược lại khối <strong>Attentive Transformer của bước tiếp theo ($i+1$)</strong>. Nhờ có $a[i]$, bước sau sẽ biết bước trước đã thu hoạch được gì để không chọn trùng lặp lại các đặc trưng cũ."
        },
        {
            index: 16,
            title: "16. Đường Đi Của d[i]: Bộ Lọc ReLU Loại Bỏ Giá Trị Âm",
            shortTitle: "16. Lọc ReLU(d[i])",
            duration: 20,
            badge: "POSITIVE EVIDENCE FILTER",
            telemetry: { input: "Vector d[i]", process: "ReLU(d[i]) = max(0, d[i])", output: "Triệt tiêu số âm → 0" },
            subtitle: "Còn vector $d[i]$ thì đi qua hàm kích hoạt <strong>ReLU: $\\mathrm{ReLU}(d[i])$</strong>. Các giá trị âm thể hiện 'không có bằng chứng' bị san bằng về 0, chỉ giữ lại các giá trị dương. Quy tắc logic: chỉ có bằng chứng tích cực mới được bỏ phiếu!"
        },
        {
            index: 17,
            title: "17. Nguồn Gốc 3 Step & Cơ Chế Cộng Dồn Decision Aggregation",
            shortTitle: "17. Cộng Dồn d_out",
            duration: 20,
            badge: "MULTI-STEP AGGREGATION",
            telemetry: { input: "3 Steps: d[1], d[2], d[3]", process: "d_out = Σ ReLU(d[i])", output: "Vector Tổng [B, N_d]" },
            subtitle: "Tại sao lại có 3 Step? TabNet là mạng tuần tự: Vòng 1 sinh ra $d[1]$, Vòng 2 sinh ra $d[2]$, Vòng 3 sinh ra $d[3]$. Sau 3 vòng, bộ tích lũy gom cả 3 vector lại và cộng theo cột: <strong>$d_{\\text{out}} = \\sum_{i=1}^3 \\mathrm{ReLU}(d[i])$</strong>. Kích thước $d_{\\text{out}}$ luôn cố định ở $N_d$, không bao giờ bị phình to!"
        },
        {
            index: 18,
            title: "18. Tầng Phân Loại Tuyến Tính W_final & Tính Toán Softmax Cụ Thể",
            shortTitle: "18. Softmax & Phán Quyết",
            duration: 20,
            badge: "FINAL CLASSIFICATION HEAD",
            telemetry: { input: "Vector d_out = [3.0, 5.0]", process: "Logits = [0.50, 3.50]", output: "Class 2: 95.26% ★" },
            subtitle: "Cuối cùng, $d_{\\text{out}}$ nhân ma trận $W_{\\text{final}}$: $1.0 \\times 3.0 - 0.5 \\times 5.0 = 0.5$ và $-0.5 \\times 3.0 + 1.0 \\times 5.0 = 3.5$. Qua Softmax: $P_2 = \\frac{e^{3.5}}{e^{0.5} + e^{3.5}} = 95.26\\%$. Mô hình dự đoán Lớp 2 với độ tin cậy tuyệt đối!"
        }
    ];

    // Compute running timeline
    let runningSec = 0;
    STEPS.forEach(s => {
        s.timeStart = runningSec;
        s.timeEnd = runningSec + s.duration;
        runningSec += s.duration;
    });

    // =========================================================================
    // 2. MONITOR CONTROLLER CLASS (3B1B CANVAS & SVG RENDERING)
    // =========================================================================
    class TabNetVideoMonitor {
        constructor() {
            this.container = document.querySelector('.video-monitor-card');
            this.canvas = document.getElementById('monitor-canvas-layer');
            this.svgStage = document.getElementById('monitor-svg-layer');
            this.playBtn = document.getElementById('monitor-btn-play');
            this.scrubber = document.getElementById('monitor-timeline-slider');
            this.timeDisplay = document.getElementById('monitor-time-val');
            this.sceneTitleBadge = document.getElementById('monitor-scene-badge');
            this.subtitleBox = document.getElementById('monitor-subtitles');
            this.subContent = document.getElementById('monitor-sub-text');
            this.subSceneTag = document.getElementById('monitor-sub-tag');
            this.speedBtn = document.getElementById('monitor-speed-btn');
            this.ccBtn = document.getElementById('monitor-cc-btn');
            this.fullscreenBtn = document.getElementById('monitor-fs-btn');
            this.pillsContainer = document.getElementById('monitor-pills-row');

            // HUD Telemetry
            this.hudTensor = document.getElementById('hud-tensor-shape');
            this.hudSparsity = document.getElementById('hud-sparsity-val');
            this.hudEnergy = document.getElementById('hud-energy-val');
            this.hudGate = document.getElementById('hud-gate-val');
            this.energyFill = document.getElementById('hud-energy-bar-fill');

            if (!this.canvas || !this.svgStage) return;

            this.ctx = this.canvas.getContext('2d');
            this.currentTime = 0;
            this.isPlaying = false;
            this.playbackSpeed = 1.0;
            this.showSubtitles = true;
            this.lastFrameTime = performance.now();
            this.currentStepIdx = 0;

            this.resizeCanvas();
            this.renderPills();
            this.initEvents();
            this.updateFrame(0);
        }

        resizeCanvas() {
            const dpr = window.devicePixelRatio || 1;
            this.canvasWidth = 960;
            this.canvasHeight = 540;
            this.canvas.width = this.canvasWidth * dpr;
            this.canvas.height = this.canvasHeight * dpr;
            this.ctx.scale(dpr, dpr);
        }

        renderPills() {
            if (!this.pillsContainer) return;
            this.pillsContainer.innerHTML = '';
            STEPS.forEach((step, idx) => {
                const btn = document.createElement('button');
                btn.className = `scene-pill-btn ${idx === 0 ? 'active' : ''}`;
                btn.textContent = step.shortTitle;
                btn.title = step.title;
                btn.addEventListener('click', () => {
                    this.seekTo(step.timeStart);
                });
                this.pillsContainer.appendChild(btn);
            });
        }

        initEvents() {
            window.addEventListener('resize', () => this.resizeCanvas());

            if (this.playBtn) {
                this.playBtn.addEventListener('click', () => this.togglePlay());
            }

            if (this.scrubber) {
                this.scrubber.addEventListener('input', (e) => {
                    const targetSec = (parseFloat(e.target.value) / 100) * TOTAL_DURATION;
                    this.seekTo(targetSec);
                });
            }

            const skipBackBtn = document.getElementById('monitor-skip-back');
            const skipFwdBtn = document.getElementById('monitor-skip-fwd');
            if (skipBackBtn) {
                skipBackBtn.addEventListener('click', () => this.seekTo(this.currentTime - 10));
            }
            if (skipFwdBtn) {
                skipFwdBtn.addEventListener('click', () => this.seekTo(this.currentTime + 10));
            }

            if (this.speedBtn) {
                this.speedBtn.addEventListener('click', () => {
                    const speeds = [1.0, 1.5, 2.0, 0.5];
                    const nextIdx = (speeds.indexOf(this.playbackSpeed) + 1) % speeds.length;
                    this.playbackSpeed = speeds[nextIdx];
                    this.speedBtn.textContent = `${this.playbackSpeed}x`;
                });
            }

            if (this.ccBtn) {
                this.ccBtn.addEventListener('click', () => {
                    this.showSubtitles = !this.showSubtitles;
                    this.ccBtn.classList.toggle('active', this.showSubtitles);
                    if (this.subtitleBox) {
                        this.subtitleBox.classList.toggle('hidden', !this.showSubtitles);
                    }
                });
            }

            if (this.fullscreenBtn) {
                this.fullscreenBtn.addEventListener('click', () => {
                    if (!document.fullscreenElement) {
                        this.container.requestFullscreen().catch(err => console.warn(err));
                    } else {
                        document.exitFullscreen().catch(err => console.warn(err));
                    }
                });
            }

            window.addEventListener('keydown', (e) => {
                if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
                if (e.code === 'Space') {
                    e.preventDefault();
                    this.togglePlay();
                } else if (e.code === 'ArrowLeft') {
                    this.seekTo(this.currentTime - 5);
                } else if (e.code === 'ArrowRight') {
                    this.seekTo(this.currentTime + 5);
                }
            });
        }

        togglePlay() {
            this.isPlaying = !this.isPlaying;
            if (this.isPlaying) {
                if (this.currentTime >= TOTAL_DURATION) {
                    this.currentTime = 0;
                }
                this.playBtn.innerHTML = '<span>⏸</span> Tạm Dừng';
                this.playBtn.classList.add('playing');
                this.lastFrameTime = performance.now();
                requestAnimationFrame((t) => this.loop(t));
            } else {
                this.playBtn.innerHTML = '<span>▶</span> Tiếp Tục';
                this.playBtn.classList.remove('playing');
            }
        }

        seekTo(seconds) {
            this.currentTime = Math.max(0, Math.min(TOTAL_DURATION, seconds));
            this.updateFrame(this.currentTime);
        }

        loop(now) {
            if (!this.isPlaying) return;

            const delta = (now - this.lastFrameTime) / 1000;
            this.lastFrameTime = now;

            this.currentTime += delta * this.playbackSpeed;

            if (this.currentTime >= TOTAL_DURATION) {
                this.currentTime = TOTAL_DURATION;
                this.isPlaying = false;
                this.playBtn.innerHTML = '<span>🔄</span> Xem Lại';
                this.updateFrame(this.currentTime);
                return;
            }

            this.updateFrame(this.currentTime);
            requestAnimationFrame((t) => this.loop(t));
        }

        formatTime(sec) {
            const m = Math.floor(sec / 60);
            const s = Math.floor(sec % 60);
            return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        }

        // =========================================================================
        // 3. FRAME UPDATE
        // =========================================================================
        updateFrame(t) {
            if (this.scrubber) {
                this.scrubber.value = (t / TOTAL_DURATION) * 100;
            }
            if (this.timeDisplay) {
                this.timeDisplay.textContent = `${this.formatTime(t)} / ${this.formatTime(TOTAL_DURATION)}`;
            }

            // Find current step
            let stepIdx = 0;
            for (let i = 0; i < STEPS.length; i++) {
                if (t >= STEPS[i].timeStart && t < STEPS[i].timeEnd) {
                    stepIdx = i;
                    break;
                }
            }
            if (t >= TOTAL_DURATION) stepIdx = STEPS.length - 1;

            this.currentStepIdx = stepIdx;
            const step = STEPS[stepIdx];

            if (this.sceneTitleBadge) {
                this.sceneTitleBadge.textContent = step.title;
            }
            const pills = document.querySelectorAll('.scene-pill-btn');
            pills.forEach((p, idx) => {
                const isActive = (idx === stepIdx);
                p.classList.toggle('active', isActive);
                if (isActive && this.isPlaying && this.pillsContainer) {
                    // Only scroll horizontally inside the pills container during active video playback, NEVER scroll the browser window
                    const pillLeft = p.offsetLeft;
                    const pillWidth = p.offsetWidth;
                    const containerWidth = this.pillsContainer.clientWidth;
                    this.pillsContainer.scrollTo({
                        left: pillLeft - (containerWidth / 2) + (pillWidth / 2),
                        behavior: 'smooth'
                    });
                }
            });

            // HUD Telemetry
            if (this.hudTensor) this.hudTensor.textContent = step.telemetry.input;
            if (this.hudSparsity) this.hudSparsity.textContent = step.telemetry.process;
            if (this.hudGate) this.hudGate.textContent = step.telemetry.output;
            if (this.hudEnergy) this.hudEnergy.textContent = step.badge;

            // Energy Bar Indicator
            if (this.energyFill) {
                if (step.index === 11) {
                    this.energyFill.style.width = '100%';
                    this.energyFill.style.background = '#EF4444';
                } else if (step.index === 12) {
                    this.energyFill.style.width = '70.71%';
                    this.energyFill.style.background = '#10B981';
                } else {
                    this.energyFill.style.width = '85%';
                    this.energyFill.style.background = '#38BDF8';
                }
            }

            // Subtitle update
            if (this.subContent && this.subSceneTag) {
                this.subSceneTag.textContent = `BƯỚC ${step.index} / 18`;
                if (this.lastSubtitleText !== step.subtitle) {
                    this.lastSubtitleText = step.subtitle;
                    this.subContent.innerHTML = step.subtitle;
                    if (typeof renderMathInElement === 'function') {
                        renderMathInElement(this.subContent, {
                            delimiters: [
                                { left: '$', right: '$', display: false },
                                { left: '$$', right: '$$', display: true }
                            ],
                            throwOnError: false
                        });
                    }
                }
            }

            // Canvas Background (3B1B Dark Slate)
            this.renderCanvasBackground(t);

            // Render Exact SVG Diagram
            const progressSec = t - step.timeStart;
            this.renderStepSvg(step, progressSec);
        }

        renderCanvasBackground(t) {
            const ctx = this.ctx;
            const w = this.canvasWidth;
            const h = this.canvasHeight;
            ctx.clearRect(0, 0, w, h);

            // Deep 3Blue1Brown Black/Slate Background
            ctx.fillStyle = '#0B0F19';
            ctx.fillRect(0, 0, w, h);

            // Very subtle millimeter graph grid
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
            ctx.lineWidth = 1;
            for (let x = 0; x < w; x += 30) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, h);
                ctx.stroke();
            }
            for (let y = 0; y < h; y += 30) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }
        }

        // =========================================================================
        // 4. STEP SVG RENDERERS (3BLUE1BROWN VISUAL CLARITY)
        // =========================================================================
        renderStepSvg(step, progressSec) {
            const svg = this.svgStage;
            const idx = step.index;

            // Signal pulse phase (0.0 -> 1.0)
            const pulse = (progressSec % 3) / 3;

            switch (idx) {
                case 1:
                    // Step 1: Overall Pipeline & Feature Transformer Highlight
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">TABNET ENCODER STEP [i] — VỊ TRÍ TRONG TỔNG THỂ</text>

                        <g transform="translate(60, 130)">
                            <!-- Box 1: Raw Input -->
                            <rect x="0" y="30" width="130" height="70" rx="8" fill="#131B2E" stroke="#334155" stroke-width="1.5" />
                            <text x="65" y="60" text-anchor="middle" fill="#E2E8F0" font-family="JetBrains Mono" font-size="12" font-weight="700">Dữ Liệu Thô (f)</text>
                            <text x="65" y="80" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="10">Kích thước: [B, D]</text>

                            <!-- Arrow -->
                            <line x1="130" y1="65" x2="170" y2="65" stroke="#64748B" stroke-width="2" />

                            <!-- Box 2: Attentive Transformer -->
                            <rect x="170" y="30" width="160" height="70" rx="8" fill="#131B2E" stroke="#334155" stroke-width="1.5" />
                            <text x="250" y="58" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="11" font-weight="700">Attentive Transformer</text>
                            <text x="250" y="78" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="10">Tạo Mặt Nạ M[i]</text>

                            <!-- Arrow -->
                            <line x1="330" y1="65" x2="370" y2="65" stroke="#64748B" stroke-width="2" />

                            <!-- Box 3: Hadamard M[i] * f -->
                            <circle cx="390" cy="65" r="16" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
                            <text x="390" y="70" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="14" font-weight="700">⊙</text>

                            <!-- Arrow to Feature Transformer -->
                            <line x1="406" y1="65" x2="450" y2="65" stroke="#38BDF8" stroke-width="3" />

                            <!-- Box 4: FEATURE TRANSFORMER (FOCAL POINT - HIGHLIGHTED) -->
                            <rect x="450" y="0" width="230" height="130" rx="12" fill="#0F282F" stroke="#38BDF8" stroke-width="2.5" />
                            <rect x="450" y="0" width="230" height="28" rx="12" fill="#0284C7" />
                            <text x="565" y="19" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11" font-weight="800">★ TIÊU ĐIỂM ĐANG KHẢO SÁT ★</text>
                            <text x="565" y="60" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="14" font-weight="800">FEATURE TRANSFORMER</text>
                            <text x="565" y="85" text-anchor="middle" fill="#E2E8F0" font-family="Inter" font-size="11">Học Tương Tác Phi Tuyến</text>
                            <text x="565" y="105" text-anchor="middle" fill="#7DD3FC" font-family="JetBrains Mono" font-size="10">2 Shared + 2 Step-Indep</text>

                            <!-- Arrow to Split -->
                            <line x1="680" y1="65" x2="730" y2="65" stroke="#64748B" stroke-width="2" />

                            <!-- Box 5: Split & Decision -->
                            <rect x="730" y="30" width="130" height="70" rx="8" fill="#131B2E" stroke="#334155" stroke-width="1.5" />
                            <text x="795" y="60" text-anchor="middle" fill="#10B981" font-family="JetBrains Mono" font-size="12" font-weight="700">Khối Split</text>
                            <text x="795" y="80" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="10">[d[i], a[i]]</text>
                        </g>

                        <!-- Context description box -->
                        <g transform="translate(180, 310)">
                            <rect width="600" height="70" rx="8" fill="#1E293B" stroke="#475569" stroke-width="1" />
                            <text x="20" y="28" fill="#F8FAFC" font-family="Inter" font-size="13" font-weight="600">Định vị kiến trúc:</text>
                            <text x="20" y="52" fill="#94A3B8" font-family="Inter" font-size="12">Feature Transformer nằm ngay sau bộ chọn đặc trưng, nhận vector thưa và biến đổi thành biểu diễn ẩn chất lượng cao.</text>
                        </g>
                    `;
                    break;

                case 2:
                    // Step 2: Input Tensor M[i] ⊙ f
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">ĐẦU VÀO (INPUT) CỦA FEATURE TRANSFORMER LÀ GÌ?</text>

                        <g transform="translate(140, 100)">
                            <text x="0" y="25" fill="#38BDF8" font-family="JetBrains Mono" font-size="16" font-weight="700">x[i] = M[i] ⊙ f ∈ ℝ^D</text>

                            <g transform="translate(0, 50)">
                                <!-- Feature 1 -->
                                <rect x="0" y="0" width="120" height="75" rx="6" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                                <text x="60" y="25" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="11">Thuộc tính 1</text>
                                <text x="60" y="54" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="16" font-weight="700">+2.45</text>

                                <!-- Feature 2 -->
                                <rect x="140" y="0" width="120" height="75" rx="6" fill="#131B2E" stroke="#334155" stroke-width="1" />
                                <text x="200" y="25" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono" font-size="11">Thuộc tính 2</text>
                                <text x="200" y="54" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono" font-size="16" font-weight="700">0.00 ❌</text>

                                <!-- Feature 3 -->
                                <rect x="280" y="0" width="120" height="75" rx="6" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                                <text x="340" y="25" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="11">Thuộc tính 3</text>
                                <text x="340" y="54" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="16" font-weight="700">-1.80</text>

                                <!-- Feature 4 -->
                                <rect x="420" y="0" width="120" height="75" rx="6" fill="#131B2E" stroke="#334155" stroke-width="1" />
                                <text x="480" y="25" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono" font-size="11">Thuộc tính 4</text>
                                <text x="480" y="54" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono" font-size="16" font-weight="700">0.00 ❌</text>

                                <!-- Feature D -->
                                <rect x="560" y="0" width="120" height="75" rx="6" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                                <text x="620" y="25" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="11">Thuộc tính D</text>
                                <text x="620" y="54" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="16" font-weight="700">+3.12</text>
                            </g>
                        </g>

                        <!-- Explanation Box -->
                        <g transform="translate(140, 275)">
                            <rect width="680" height="100" rx="8" fill="#141E33" stroke="#2563EB" stroke-width="1.5" />
                            <text x="20" y="28" fill="#93C5FD" font-family="Inter" font-size="13" font-weight="700">Bản chất của vector đầu vào x[i]:</text>
                            <text x="20" y="52" fill="#E2E8F0" font-family="Inter" font-size="12">• Mặt nạ Sparsemax ép ~80% thuộc tính thừa về số 0 để tạo tính giải thích được.</text>
                            <text x="20" y="74" fill="#E2E8F0" font-family="Inter" font-size="12">• Chỉ các thuộc tính cốt lõi (khác 0) mới được đưa vào xử lý tiếp theo.</text>
                            <text x="20" y="93" fill="#38BDF8" font-family="JetBrains Mono" font-size="11">→ Tensor Shape: [Batch_Size, D] (với D là số cột thuộc tính của bảng)</text>
                        </g>
                    `;
                    break;

                case 3:
                    // Step 3: Neural Network Visualization of FC: D Nodes -> 2H Nodes & Weight Matrix W
                    const inputNodesY = [70, 110, 150, 190];
                    const outputNodesY = [50, 80, 110, 140, 170, 200];
                    let synapseSvg = '';
                    inputNodesY.forEach((iy, iIdx) => {
                        outputNodesY.forEach((oy, oIdx) => {
                            const isHot = (iIdx === 1 && oIdx === 2);
                            const strokeCol = isHot ? '#F59E0B' : 'rgba(255, 255, 255, 0.12)';
                            const strokeW = isHot ? 2.5 : 1;
                            synapseSvg += `<line x1="140" y1="${iy}" x2="380" y2="${oy}" stroke="${strokeCol}" stroke-width="${strokeW}" class="synapse-line" />`;
                        });
                    });

                    svg.innerHTML = `
                        <text x="480" y="40" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">GIẢI PHẪU TẦNG FULLY CONNECTED (FC): NƠ-RON, DÂY NỐI & MA TRẬN TRỌNG SỐ W</text>

                        <!-- Synapse Connections Network -->
                        <g transform="translate(60, 60)">
                            ${synapseSvg}

                            <!-- Input Node Column (D Nodes) -->
                            <text x="100" y="25" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">D NƠ-RON ĐẦU VÀO</text>
                            <circle cx="100" cy="70" r="16" fill="#0C2836" stroke="#38BDF8" stroke-width="2" class="neural-node pulse-glow" />
                            <text x="100" y="74" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">x₁</text>

                            <circle cx="100" cy="110" r="16" fill="#0C2836" stroke="#38BDF8" stroke-width="2" class="neural-node pulse-glow" />
                            <text x="100" y="114" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">x₂</text>

                            <circle cx="100" cy="150" r="16" fill="#0C2836" stroke="#38BDF8" stroke-width="2" class="neural-node pulse-glow" />
                            <text x="100" y="154" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">x₃</text>

                            <circle cx="100" cy="190" r="16" fill="#0C2836" stroke="#38BDF8" stroke-width="2" class="neural-node pulse-glow" />
                            <text x="100" y="194" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">x_D</text>

                            <!-- Highlighted Synapse Label -->
                            <rect x="220" y="90" width="90" height="26" rx="4" fill="#2E1C0C" stroke="#F59E0B" />
                            <text x="265" y="107" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="11" font-weight="700">Trọng số w_ij</text>

                            <!-- Output Node Column (2H Nodes) -->
                            <text x="420" y="25" text-anchor="middle" fill="#10B981" font-family="JetBrains Mono" font-size="12" font-weight="700">2H NƠ-RON ĐẦU RA</text>
                            <circle cx="420" cy="50" r="14" fill="#0F2D24" stroke="#10B981" stroke-width="2" class="neural-node" />
                            <text x="420" y="54" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">z₁</text>

                            <circle cx="420" cy="80" r="14" fill="#0F2D24" stroke="#10B981" stroke-width="2" class="neural-node" />
                            <text x="420" y="84" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">z₂</text>

                            <circle cx="420" cy="110" r="14" fill="#0F2D24" stroke="#F59E0B" stroke-width="2.5" class="neural-node pulse-glow" />
                            <text x="420" y="114" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="10" font-weight="700">z_i</text>

                            <circle cx="420" cy="140" r="14" fill="#0F2D24" stroke="#10B981" stroke-width="2" class="neural-node" />
                            <text x="420" y="144" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">z₄</text>

                            <circle cx="420" cy="170" r="14" fill="#0F2D24" stroke="#10B981" stroke-width="2" class="neural-node" />
                            <text x="420" y="174" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10">z₅</text>

                            <circle cx="420" cy="200" r="14" fill="#0F2D24" stroke="#10B981" stroke-width="2" class="neural-node" />
                            <text x="420" y="204" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9">z_2H</text>

                            <!-- Mathematical Equivalence Panel (Right) -->
                            <g transform="translate(490, 30)">
                                <rect width="320" height="190" rx="8" fill="#18181B" stroke="#3F3F46" stroke-width="1.5" />
                                <text x="160" y="26" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="12" font-weight="700">MA TRẬN TRỌNG SỐ W LÀ GÌ?</text>
                                <text x="20" y="55" fill="#E4E4E7" font-family="Inter" font-size="11">• Là bảng gom toàn bộ các trọng số $w_{ij}$ của các dây nối.</text>
                                <text x="20" y="78" fill="#E4E4E7" font-family="Inter" font-size="11">• Có $2H$ hàng và $D$ cột: $W \\in \\mathbb{R}^{2H \\times D}$.</text>
                                <line x1="20" y1="92" x2="300" y2="92" stroke="#334155" />
                                <text x="160" y="115" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="13" font-weight="700">z_i = ∑_{j=1}^D (w_{ij} · x_j) + b_i</text>
                                <text x="160" y="140" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="800">Vector z = W · x + b ∈ ℝ^{2H}</text>
                                <text x="160" y="170" text-anchor="middle" fill="#A7F3D0" font-family="Inter" font-size="11">H là số chiều ẩn do kỹ sư chọn (ví dụ H=8 → 2H=16 nơ-ron)</text>
                            </g>
                        </g>

                        <!-- Bottom Explanation -->
                        <g transform="translate(100, 320)">
                            <rect width="760" height="65" rx="8" fill="#111827" stroke="#374151" />
                            <text x="20" y="26" fill="#34D399" font-family="Inter" font-size="12" font-weight="700">Tại sao cần mở rộng lên 2H nơ-ron?</text>
                            <text x="20" y="48" fill="#CBD5E1" font-family="Inter" font-size="12">Vì ở ngay bước sau (GLU), ta cần chia $2H$ nơ-ron này làm 2 nửa bằng nhau: $H$ nơ-ron mang nội dung và $H$ nơ-ron điều khiển cổng van!</text>
                        </g>
                    `;
                    break;

                case 4:
                    // Step 4: Ghost Batch Normalization
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">THÀNH PHẦN CON 2: GHOST BATCH NORMALIZATION (GBN)</text>

                        <g transform="translate(120, 95)">
                            <!-- Big Batch -->
                            <rect x="0" y="20" width="200" height="170" rx="8" fill="#131B2E" stroke="#334155" stroke-width="1.5" />
                            <text x="100" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" font-weight="700">MINI-BATCH LỚN (B=128)</text>
                            
                            <rect x="15" y="60" width="170" height="24" rx="4" fill="#1E293B" stroke="#38BDF8" />
                            <text x="100" y="76" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="10">Sub-batch 1: 32 mẫu</text>

                            <rect x="15" y="90" width="170" height="24" rx="4" fill="#1E293B" stroke="#38BDF8" />
                            <text x="100" y="106" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="10">Sub-batch 2: 32 mẫu</text>

                            <rect x="15" y="120" width="170" height="24" rx="4" fill="#1E293B" stroke="#38BDF8" />
                            <text x="100" y="136" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="10">Sub-batch 3: 32 mẫu</text>

                            <rect x="15" y="150" width="170" height="24" rx="4" fill="#1E293B" stroke="#38BDF8" />
                            <text x="100" y="166" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="10">Sub-batch 4: 32 mẫu</text>

                            <!-- Process Arrow -->
                            <line x1="220" y1="105" x2="300" y2="105" stroke="#38BDF8" stroke-width="2" />

                            <!-- Normalization Formula Box with native SVG Fraction -->
                            <rect x="300" y="20" width="400" height="170" rx="8" fill="#0E2338" stroke="#0284C7" stroke-width="2" />
                            <text x="500" y="48" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="13" font-weight="700">CÔNG THỨC CHUẨN HÓA TỪNG SUB-BATCH</text>
                            
                            <!-- Clean Fraction: x̂ = (x - μ) / √(σ² + ε) -->
                            <g transform="translate(420, 80)">
                                <text x="0" y="18" fill="#FFFFFF" font-family="JetBrains Mono" font-size="18" font-weight="700">x̂ = </text>
                                <text x="60" y="6" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">x - μ_ghost</text>
                                <line x1="15" y1="13" x2="105" y2="13" stroke="#FFFFFF" stroke-width="2" />
                                <text x="60" y="32" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">√(σ²_ghost + ε)</text>
                            </g>

                            <text x="500" y="145" text-anchor="middle" fill="#7DD3FC" font-family="JetBrains Mono" font-size="13">y = γ · x̂ + β</text>
                            <text x="500" y="170" text-anchor="middle" fill="#A7F3D0" font-family="Inter" font-size="11">✓ Đầu ra: Tensor [B, 2H] đã chuẩn hóa ổn định</text>
                        </g>

                        <!-- Insight Note -->
                        <g transform="translate(120, 310)">
                            <rect width="700" height="80" rx="8" fill="#1A1F2C" stroke="#2B3A55" />
                            <text x="20" y="28" fill="#38BDF8" font-family="Inter" font-size="13" font-weight="700">Tại sao dùng Ghost BN thay vì Standard BN?</text>
                            <text x="20" y="50" fill="#CBD5E1" font-family="Inter" font-size="12">• Tránh việc các thống kê μ và σ bị lệch do các mẫu ngoại lai (outliers) trong batch lớn.</text>
                            <text x="20" y="70" fill="#CBD5E1" font-family="Inter" font-size="12">• Tạo nhiễu ngẫu nhiên nhẹ giữa các sub-batch giúp mô hình tổng quát hóa tốt hơn.</text>
                        </g>
                    `;
                    break;

                case 5:
                    // Step 5: GLU - Vector array physical split
                    // Animate offset: array breaks apart
                    const splitOffset = Math.min(25, progressSec * 4);
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">TRÁI TIM GLU: MẢNG 8 Ô SỐ ĐƯỢC CẮT ĐÔI THÀNH 2 MẢNG 4 Ô NHƯ THẾ NÀO?</text>

                        <!-- Concrete 8-element Array -->
                        <g transform="translate(140, 110)">
                            <text x="340" y="25" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12">MẢNG VECTOR BAN ĐẦU: 2H = 8 Ô SỐ</text>

                            <!-- Left 4 cells (z_A) sliding left -->
                            <g transform="translate(${-splitOffset}, 45)">
                                <rect x="0" y="0" width="75" height="60" rx="4" fill="#0C2836" stroke="#38BDF8" stroke-width="1.5" />
                                <text x="37" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">+2.1</text>

                                <rect x="80" y="0" width="75" height="60" rx="4" fill="#0C2836" stroke="#38BDF8" stroke-width="1.5" />
                                <text x="117" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">-0.5</text>

                                <rect x="160" y="0" width="75" height="60" rx="4" fill="#0C2836" stroke="#38BDF8" stroke-width="1.5" />
                                <text x="197" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">+3.4</text>

                                <rect x="240" y="0" width="75" height="60" rx="4" fill="#0C2836" stroke="#38BDF8" stroke-width="1.5" />
                                <text x="277" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">+1.2</text>

                                <text x="157" y="85" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="14" font-weight="700">MẢNG z_A [H=4 Ô]</text>
                                <text x="157" y="105" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="11">(Nhánh nội dung dữ liệu)</text>
                            </g>

                            <!-- Scissors / Cut Divider -->
                            <line x1="335" y1="35" x2="335" y2="120" stroke="#EF4444" stroke-width="3" stroke-dasharray="4 4" />
                            <text x="335" y="28" text-anchor="middle" fill="#EF4444" font-family="Inter" font-size="16">✂️ Cắt</text>

                            <!-- Right 4 cells (z_B) sliding right -->
                            <g transform="translate(${splitOffset}, 45)">
                                <rect x="355" y="0" width="75" height="60" rx="4" fill="#24113D" stroke="#C084FC" stroke-width="1.5" />
                                <text x="392" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">+0.8</text>

                                <rect x="435" y="0" width="75" height="60" rx="4" fill="#24113D" stroke="#C084FC" stroke-width="1.5" />
                                <text x="472" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">-2.1</text>

                                <rect x="515" y="0" width="75" height="60" rx="4" fill="#24113D" stroke="#C084FC" stroke-width="1.5" />
                                <text x="552" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">+1.5</text>

                                <rect x="595" y="0" width="75" height="60" rx="4" fill="#24113D" stroke="#C084FC" stroke-width="1.5" />
                                <text x="632" y="36" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14" font-weight="700">-0.4</text>

                                <text x="512" y="85" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="14" font-weight="700">MẢNG z_B [H=4 Ô]</text>
                                <text x="512" y="105" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="11">(Nhánh điều khiển cổng van)</text>
                            </g>
                        </g>

                        <!-- Code equivalence box -->
                        <g transform="translate(140, 290)">
                            <rect width="680" height="90" rx="8" fill="#0F172A" stroke="#334155" />
                            <text x="20" y="28" fill="#38BDF8" font-family="JetBrains Mono" font-size="13">Lệnh trong PyTorch:</text>
                            <text x="20" y="54" fill="#F8FAFC" font-family="JetBrains Mono" font-size="14">z_A, z_B = torch.chunk(gbn_output, chunks=2, dim=-1)</text>
                            <text x="20" y="76" fill="#94A3B8" font-family="Inter" font-size="11">Hàm chunk chia đôi mảng theo trục cuối cùng, sinh ra 2 vector con có chiều dài đúng bằng H.</text>
                        </g>
                    `;
                    break;

                case 6:
                    // Step 6: Sigmoid Gate Mechanism
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">HOẠT ĐỘNG CỦA VAN SIGMOID σ(z_B) VỚI CÁC SỐ THỰC TẾ</text>

                        <g transform="translate(100, 95)">
                            <!-- 3 Input numbers -->
                            <rect x="0" y="10" width="160" height="170" rx="8" fill="#1E293B" stroke="#C084FC" stroke-width="1.5" />
                            <text x="80" y="35" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="12" font-weight="700">Vector z_B</text>
                            <text x="80" y="70" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z_B[1] = +2.50</text>
                            <text x="80" y="110" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z_B[2] = 0.00</text>
                            <text x="80" y="150" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z_B[3] = -3.00</text>

                            <!-- Arrow -->
                            <line x1="170" y1="95" x2="230" y2="95" stroke="#C084FC" stroke-width="2" />

                            <!-- Sigmoid Box with native Fraction -->
                            <rect x="230" y="10" width="220" height="170" rx="8" fill="#24113D" stroke="#A855F7" stroke-width="2" />
                            <text x="340" y="38" text-anchor="middle" fill="#F3E8FF" font-family="JetBrains Mono" font-size="13" font-weight="700">HÀM SIGMOID σ(x)</text>
                            
                            <!-- Fraction 1 / (1 + e^-x) -->
                            <g transform="translate(290, 75)">
                                <text x="50" y="-8" text-anchor="middle" fill="#D8B4FE" font-family="JetBrains Mono" font-size="18" font-weight="700">1</text>
                                <line x1="15" y1="0" x2="85" y2="0" stroke="#D8B4FE" stroke-width="2" />
                                <text x="50" y="24" text-anchor="middle" fill="#D8B4FE" font-family="JetBrains Mono" font-size="15" font-weight="700">1 + e^-x</text>
                            </g>
                            <text x="340" y="135" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="11">Nén mọi số về khoảng (0, 1)</text>
                            <text x="340" y="160" text-anchor="middle" fill="#A7F3D0" font-family="JetBrains Mono" font-size="11">Luôn nhận giá trị DƯƠNG</text>

                            <!-- Arrow -->
                            <line x1="460" y1="95" x2="520" y2="95" stroke="#C084FC" stroke-width="2" />

                            <!-- Gate Output -->
                            <rect x="520" y="10" width="240" height="170" rx="8" fill="#131B2E" stroke="#10B981" stroke-width="2" />
                            <text x="640" y="35" text-anchor="middle" fill="#10B981" font-family="JetBrains Mono" font-size="12" font-weight="700">Độ Mở Cổng Van σ(z_B)</text>
                            <text x="640" y="70" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="14" font-weight="700">0.924 (Mở 92.4%) ★</text>
                            <text x="640" y="110" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="14">0.500 (Mở 50.0%)</text>
                            <text x="640" y="150" text-anchor="middle" fill="#F87171" font-family="JetBrains Mono" font-size="14">0.047 (Chặn 95.3%)</text>
                        </g>

                        <g transform="translate(100, 290)">
                            <rect width="760" height="95" rx="8" fill="#111827" stroke="#374151" />
                            <text x="20" y="28" fill="#34D399" font-family="Inter" font-size="13" font-weight="700">Ý nghĩa thực tiễn:</text>
                            <text x="20" y="52" fill="#E5E7EB" font-family="Inter" font-size="12">• Nếu mạng thấy thông tin tại nơ-ron này quan trọng, nó học để $z_B > 0$, van mở cho tín hiệu đi qua.</text>
                            <text x="20" y="74" fill="#E5E7EB" font-family="Inter" font-size="12">• Nếu thấy nhiễu hoặc không liên quan, mạng học để $z_B < 0$, van lập tức khép lại chặn đứng nhiễu.</text>
                        </g>
                    `;
                    break;

                case 7:
                    // Step 7: Hadamard Element-wise Product
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">PHÉP NHÂN HADAMARD TỪNG PHẦN TỬ: z_A ⊗ σ(z_B)</text>

                        <g transform="translate(80, 100)">
                            <!-- Vector z_A -->
                            <rect x="0" y="10" width="180" height="160" rx="8" fill="#0C2836" stroke="#38BDF8" stroke-width="1.5" />
                            <text x="90" y="35" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">Dữ Liệu z_A</text>
                            <text x="90" y="70" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z_A[1] = +4.00</text>
                            <text x="90" y="105" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z_A[2] = +2.00</text>
                            <text x="90" y="140" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z_A[3] = +10.0</text>

                            <!-- Symbol Multiply -->
                            <text x="215" y="95" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="24" font-weight="700">⊗</text>

                            <!-- Vector sigma(z_B) -->
                            <rect x="250" y="10" width="180" height="160" rx="8" fill="#24113D" stroke="#C084FC" stroke-width="1.5" />
                            <text x="340" y="35" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="12" font-weight="700">Cổng Van σ(z_B)</text>
                            <text x="340" y="70" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">0.92 (Van mở)</text>
                            <text x="340" y="105" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">0.50 (Mở 50%)</text>
                            <text x="340" y="140" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">0.05 (Van đóng)</text>

                            <!-- Symbol Equals -->
                            <text x="465" y="95" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="24">=</text>

                            <!-- Output Vector GLU -->
                            <rect x="500" y="10" width="280" height="160" rx="8" fill="#0F2D24" stroke="#10B981" stroke-width="2" />
                            <text x="640" y="35" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="12" font-weight="700">KẾT QUẢ ĐẦU RA GLU</text>
                            <text x="640" y="70" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="15" font-weight="700">4.00 × 0.92 = 3.68</text>
                            <text x="640" y="105" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="15">2.00 × 0.50 = 1.00</text>
                            <text x="640" y="140" text-anchor="middle" fill="#F87171" font-family="JetBrains Mono" font-size="15">10.0 × 0.05 = 0.50 ❌</text>
                        </g>

                        <g transform="translate(80, 290)">
                            <rect width="800" height="95" rx="8" fill="#18181B" stroke="#3F3F46" />
                            <text x="20" y="28" fill="#FCD34D" font-family="Inter" font-size="13" font-weight="700">Quan sát kỹ thuật:</text>
                            <text x="20" y="52" fill="#E4E4E7" font-family="Inter" font-size="12">• Phần tử thứ 3 có giá trị rất lớn (10.0), nhưng do gặp van đóng (0.05) nên bị dập tắt chỉ còn 0.50.</text>
                            <text x="20" y="74" fill="#E4E4E7" font-family="Inter" font-size="12">• Mạng nơ-ron học cách điều khiển dòng thông tin mà không sợ các số ngoại lai làm nổ gradient.</text>
                        </g>
                    `;
                    break;

                case 8:
                    // Step 8: Mathematical Piecewise Comparison ReLU vs GLU with Fractions
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">SO SÁNH TOÁN HỌC: TẠI SAO GLU TRIỆT TIÊU DYING NEURONS CỦA RELU?</text>

                        <g transform="translate(60, 85)">
                            <!-- ReLU Column (Left) -->
                            <rect x="0" y="10" width="400" height="195" rx="8" fill="#1F1515" stroke="#EF4444" stroke-width="1.5" />
                            <text x="200" y="38" text-anchor="middle" fill="#F87171" font-family="JetBrains Mono" font-size="13" font-weight="700">❌ HÀM KÍCH HOẠT RELU KINH ĐIỂN</text>
                            
                            <text x="30" y="75" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">ReLU(x) = { x  (khi x &gt; 0)</text>
                            <text x="110" y="95" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">{ 0  (khi x ≤ 0)</text>
                            
                            <text x="30" y="130" fill="#FCA5A5" font-family="JetBrains Mono" font-size="13" font-weight="700">d(ReLU)/dx = { 1  (khi x &gt; 0)</text>
                            <text x="145" y="150" fill="#EF4444" font-family="JetBrains Mono" font-size="14" font-weight="800">{ 0  (khi x &lt; 0) ⚠️</text>
                            
                            <text x="200" y="185" text-anchor="middle" fill="#F87171" font-family="Inter" font-size="11">Ví dụ: x = -2.5 → Đạo hàm = 0 → CHẾT NƠ-RON!</text>

                            <!-- GLU Column (Right) -->
                            <rect x="430" y="10" width="410" height="195" rx="8" fill="#0F2D24" stroke="#10B981" stroke-width="2" />
                            <text x="635" y="38" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="13" font-weight="700">✓ VAN ĐIỀU ÁP GATED LINEAR UNIT (GLU)</text>
                            
                            <!-- Formula: GLU = z_A / (1 + e^-z_B) -->
                            <g transform="translate(480, 70)">
                                <text x="0" y="14" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">GLU(z_A, z_B) = </text>
                                <text x="180" y="2" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">z_A</text>
                                <line x1="140" y1="8" x2="220" y2="8" stroke="#FFFFFF" stroke-width="1.5" />
                                <text x="180" y="24" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">1 + e^-z_B</text>
                            </g>

                            <!-- Derivative Formula: ∂GLU / ∂z_A = 1 / (1 + e^-z_B) > 0 -->
                            <g transform="translate(460, 125)">
                                <text x="0" y="14" fill="#34D399" font-family="JetBrains Mono" font-size="13" font-weight="700">∂GLU / ∂z_A = </text>
                                <text x="160" y="2" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="13" font-weight="700">1</text>
                                <line x1="120" y1="8" x2="200" y2="8" stroke="#34D399" stroke-width="1.5" />
                                <text x="160" y="24" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="13" font-weight="700">1 + e^-z_B</text>
                                <text x="220" y="14" fill="#34D399" font-family="JetBrains Mono" font-size="15" font-weight="800">&gt; 0 ★</text>
                            </g>

                            <text x="635" y="185" text-anchor="middle" fill="#A7F3D0" font-family="Inter" font-size="11">Ví dụ: z_A = -2.5, z_B = 1.0 → Đạo hàm = 0.731 &gt; 0 (SỐNG!)</text>
                        </g>

                        <!-- Bottom Explanation -->
                        <g transform="translate(60, 305)">
                            <rect width="840" height="80" rx="8" fill="#131B2E" stroke="#38BDF8" />
                            <text x="20" y="28" fill="#38BDF8" font-family="Inter" font-size="13" font-weight="700">Kết luận học thuật:</text>
                            <text x="20" y="52" fill="#E2E8F0" font-family="Inter" font-size="12">Do hàm Sigmoid luôn nhận giá trị dương $> 0$ với mọi số thực, gradient luôn có đường truyền thông suốt để quay về cập nhật các nơ-ron phía trước, triệt tiêu hoàn toàn vấn đề Dying Neurons!</text>
                        </g>
                    `;
                    break;

                case 9:
                    // Step 9: Completed Layer 1 Output
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">HOÀN TẤT TẦNG 1: VECTOR BIỂU DIỄN ẨN h_1 SẴN SÀNG SANG TẦNG 2</text>

                        <g transform="translate(120, 105)">
                            <rect x="0" y="10" width="340" height="180" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="2" />
                            <rect x="0" y="10" width="340" height="30" rx="10" fill="#0369A1" />
                            <text x="170" y="30" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11" font-weight="700">TẦNG 1 (SHARED LAYER 1)</text>

                            <text x="170" y="75" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12">Tầng FC (D → 2H)</text>
                            <text x="170" y="100" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="11">↓</text>
                            <text x="170" y="125" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12">Ghost BatchNorm (GBN)</text>
                            <text x="170" y="150" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="11">↓</text>
                            <text x="170" y="175" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">GLU (2H → H)</text>

                            <!-- Arrow -->
                            <line x1="340" y1="100" x2="450" y2="100" stroke="#38BDF8" stroke-width="3" />

                            <!-- Vector Box -->
                            <rect x="450" y="25" width="270" height="150" rx="8" fill="#0C2836" stroke="#10B981" stroke-width="2" />
                            <text x="585" y="55" text-anchor="middle" fill="#10B981" font-family="JetBrains Mono" font-size="14" font-weight="700">OUTPUT TẦNG 1: VECTOR h_1</text>
                            <text x="585" y="90" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="18" font-weight="800">Kích thước: [Batch, H]</text>
                            <text x="585" y="120" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="11">Phương sai chuẩn tắc: Var(h_1) = 1.00</text>
                            <text x="585" y="148" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="12">→ Sẵn sàng đi vào Tầng 2!</text>
                        </g>

                        <g transform="translate(120, 315)">
                            <rect width="720" height="70" rx="8" fill="#1A1F2C" stroke="#2B3A55" />
                            <text x="20" y="28" fill="#38BDF8" font-family="Inter" font-size="13" font-weight="700">Chuyển tiếp sang Tầng 2:</text>
                            <text x="20" y="50" fill="#CBD5E1" font-family="Inter" font-size="12">Tầng 2 sẽ nhận vector $h_1$ này. Nhưng Tầng 2 có thêm một nhánh rẽ đặc biệt gọi là Kết nối tắt Residual!</text>
                        </g>
                    `;
                    break;

                case 10:
                    // Step 10: Layer 2 & Residual Skip Connection
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">TẦNG 2 VÀ CƠ CHẾ KẾT NỐI TẮT RESIDUAL (SKIP CONNECTION)</text>

                        <g transform="translate(100, 100)">
                            <!-- Input h_1 -->
                            <rect x="0" y="70" width="90" height="60" rx="6" fill="#0C2836" stroke="#38BDF8" stroke-width="1.5" />
                            <text x="45" y="105" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="13" font-weight="700">h_1 [H]</text>

                            <!-- Branching Dot -->
                            <line x1="90" y1="100" x2="150" y2="100" stroke="#38BDF8" stroke-width="2.5" />
                            <circle cx="150" cy="100" r="5" fill="#38BDF8" />

                            <!-- Path 1: Top Bypass -->
                            <path d="M 150 100 L 150 25 L 500 25 L 500 80" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="6 4" />
                            <text x="325" y="18" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="11" font-weight="700">ĐƯỜNG TẮT RESIDUAL (Giữ nguyên h_1)</text>

                            <!-- Path 2: Layer 2 Block -->
                            <line x1="150" y1="100" x2="220" y2="100" stroke="#38BDF8" stroke-width="2" />
                            <rect x="220" y="65" width="200" height="70" rx="8" fill="#131B2E" stroke="#C084FC" stroke-width="2" />
                            <text x="320" y="95" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="12" font-weight="700">KHỐI TẦNG 2</text>
                            <text x="320" y="115" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="10">FC + GBN + GLU → Δh_2</text>

                            <line x1="420" y1="100" x2="480" y2="100" stroke="#C084FC" stroke-width="2" />

                            <!-- Sum Circle -->
                            <circle cx="500" cy="100" r="20" fill="#1E293B" stroke="#F59E0B" stroke-width="2" />
                            <text x="500" y="107" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono" font-size="20" font-weight="700">+</text>

                            <!-- Sum Output -->
                            <line x1="520" y1="100" x2="590" y2="100" stroke="#F59E0B" stroke-width="2.5" />
                            <rect x="590" y="65" width="170" height="70" rx="8" fill="#241B0E" stroke="#F59E0B" stroke-width="2" />
                            <text x="675" y="95" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="12" font-weight="700">TỔNG RESIDUAL</text>
                            <text x="675" y="118" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">h_1 + Δh_2</text>
                        </g>

                        <!-- Warning Box -->
                        <g transform="translate(100, 290)">
                            <rect width="760" height="95" rx="8" fill="#261214" stroke="#EF4444" stroke-width="1.5" />
                            <text x="20" y="28" fill="#F87171" font-family="Inter" font-size="13" font-weight="700">⚠️ Vấn đề toán học xuất hiện ngay tại nút cộng này:</text>
                            <text x="20" y="52" fill="#FECACA" font-family="Inter" font-size="12">• Cả hai tín hiệu h_1 và Δh_2 đều có phương sai chuẩn hóa là Var = 1.0.</text>
                            <text x="20" y="74" fill="#FECACA" font-family="Inter" font-size="12">• Khi cộng lại với nhau, phương sai mới của tổng sẽ tăng vọt lên 2.0!</text>
                        </g>
                    `;
                    break;

                case 11:
                    // Step 11: Mathematical Risk: Variance Explosion
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">BÙNG NỔ PHƯƠNG SAI NẾU KHÔNG CÓ HỆ SỐ CHUẨN HÓA</text>

                        <g transform="translate(120, 90)">
                            <rect x="0" y="10" width="720" height="120" rx="8" fill="#18181B" stroke="#71717A" stroke-width="1.5" />
                            <text x="360" y="40" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono" font-size="14" font-weight="700">ĐỊNH LÝ TỔNG HAI BIẾN ĐỘC LẬP (VARIANCE ADDITION)</text>
                            <text x="360" y="75" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="18" font-weight="700">Var(X + Y) = Var(X) + Var(Y) = 1.0 + 1.0 = 2.0</text>
                            <text x="360" y="110" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="12">Mỗi lần đi qua một kết nối tắt Residual, phương sai bị nhân đôi!</text>
                        </g>

                        <!-- Escalation Graph -->
                        <g transform="translate(120, 240)">
                            <text x="0" y="0" fill="#EF4444" font-family="JetBrains Mono" font-size="13" font-weight="700">Sự bùng nổ phương sai qua 4 tầng nếu không chuẩn hóa:</text>

                            <rect x="0" y="20" width="160" height="40" rx="6" fill="#1E293B" stroke="#64748B" />
                            <text x="80" y="45" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="12">Tầng 1: Var = 1.0</text>

                            <rect x="180" y="20" width="160" height="40" rx="6" fill="#3D1A1E" stroke="#EF4444" />
                            <text x="260" y="45" text-anchor="middle" fill="#FCA5A5" font-family="JetBrains Mono" font-size="12">Tầng 2: Var = 2.0</text>

                            <rect x="360" y="20" width="160" height="40" rx="6" fill="#52151B" stroke="#EF4444" />
                            <text x="440" y="45" text-anchor="middle" fill="#F87171" font-family="JetBrains Mono" font-size="12">Tầng 3: Var = 4.0</text>

                            <rect x="540" y="20" width="180" height="40" rx="6" fill="#751119" stroke="#EF4444" stroke-width="2" />
                            <text x="630" y="45" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="12" font-weight="800">Tầng 4: Var = 8.0 ⚠️</text>
                        </g>

                        <g transform="translate(120, 320)">
                            <text x="360" y="40" text-anchor="middle" fill="#F87171" font-family="Inter" font-size="13" font-weight="600">Hậu quả: Năng lượng tín hiệu bùng nổ khiến gradient mất ổn định, mô hình khó hội tụ.</text>
                        </g>
                    `;
                    break;

                case 12:
                    // Step 12: The Secret of Sqrt(0.5)
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">BÍ MẬT HỆ SỐ CĂN 0.5 (√0.5): BẢO TOÀN PHƯƠNG SAI 1.0 HOÀN HẢO</text>

                        <g transform="translate(120, 90)">
                            <rect x="0" y="10" width="720" height="150" rx="10" fill="#0E2D20" stroke="#10B981" stroke-width="2.5" />
                            <text x="360" y="45" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="13" font-weight="700">ĐỊNH LÝ GEHRING ET AL. 2017 TRONG CONVSEQ2SEQ & TABNET</text>
                            
                            <text x="360" y="85" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="18" font-weight="800">h_next = √(0.5) × (h + Δh)</text>
                            
                            <text x="360" y="125" text-anchor="middle" fill="#A7F3D0" font-family="JetBrains Mono" font-size="16">Var(h_next) = [√(0.5)]² × Var(h + Δh) = 0.5 × 2.0 = 1.00 ★</text>
                            <text x="360" y="148" text-anchor="middle" fill="#6EE7B7" font-family="Inter" font-size="11">Phương sai được nén trở lại chính xác 1.00 chuẩn tắc!</text>
                        </g>

                        <!-- Circuit Diagram -->
                        <g transform="translate(200, 260)">
                            <circle cx="50" cy="50" r="18" fill="#1E293B" stroke="#F59E0B" stroke-width="2" />
                            <text x="50" y="56" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono" font-size="16" font-weight="700">+</text>
                            <text x="50" y="85" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="10">Var = 2.0</text>

                            <line x1="70" y1="50" x2="150" y2="50" stroke="#10B981" stroke-width="3" />

                            <rect x="150" y="25" width="140" height="50" rx="8" fill="#047857" stroke="#34D399" stroke-width="2" />
                            <text x="220" y="55" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="16" font-weight="800">× √(0.5)</text>

                            <line x1="290" y1="50" x2="370" y2="50" stroke="#10B981" stroke-width="3" />

                            <rect x="370" y="25" width="170" height="50" rx="8" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                            <text x="455" y="47" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">TÍN HIỆU ỔN ĐỊNH</text>
                            <text x="455" y="65" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="12" font-weight="700">Var = 1.00</text>
                        </g>

                        <g transform="translate(120, 360)">
                            <text x="360" y="25" text-anchor="middle" fill="#A7F3D0" font-family="Inter" font-size="12">Nhờ nhân với √(0.5) ≈ 0.7071, mô hình có thể xếp chồng bao nhiêu tầng tùy ý mà năng lượng không bao giờ bị trôi!</text>
                        </g>
                    `;
                    break;

                case 13:
                    // Step 13: Architecture Comparison: TabNet vs MLP vs CNN
                    svg.innerHTML = `
                        <text x="480" y="40" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">SO SÁNH KIẾN TRÚC: TABNET VS MLP VS CNN</text>

                        <g transform="translate(60, 75)">
                            <!-- Column 1: MLP -->
                            <rect x="0" y="10" width="260" height="210" rx="8" fill="#131B2E" stroke="#334155" stroke-width="1.5" />
                            <text x="130" y="38" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="13" font-weight="700">1. MẠNG MLP KINH ĐIỂN</text>
                            <text x="20" y="70" fill="#E2E8F0" font-family="Inter" font-size="11">• Mỗi tầng có ma trận W độc lập.</text>
                            <text x="20" y="95" fill="#E2E8F0" font-family="Inter" font-size="11">• Không chia sẻ trọng số nào.</text>
                            <text x="20" y="120" fill="#F87171" font-family="Inter" font-size="11">• Rất nhanh bị phình to tham số.</text>
                            <text x="20" y="145" fill="#F87171" font-family="Inter" font-size="11">• Dễ bị Overfitting trên bảng.</text>
                            <rect x="20" y="165" width="220" height="36" rx="4" fill="#1E293B" />
                            <text x="130" y="188" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono" font-size="11">Params: O(L · H²)</text>

                            <!-- Column 2: CNN -->
                            <rect x="290" y="10" width="260" height="210" rx="8" fill="#17112E" stroke="#7C3AED" stroke-width="1.5" />
                            <text x="420" y="38" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="13" font-weight="700">2. MẠNG CNN (IMAGE)</text>
                            <text x="310" y="70" fill="#E2E8F0" font-family="Inter" font-size="11">• Chia sẻ trọng số qua KHÔNG GIAN.</text>
                            <text x="310" y="95" fill="#E2E8F0" font-family="Inter" font-size="11">• Filter nhỏ quét qua toàn bộ ảnh.</text>
                            <text x="310" y="120" fill="#34D399" font-family="Inter" font-size="11">• Rất ít tham số, chống dịch chuyển.</text>
                            <text x="310" y="145" fill="#EF4444" font-family="Inter" font-size="11">• Không dùng trực tiếp cho bảng được.</text>
                            <rect x="310" y="165" width="220" height="36" rx="4" fill="#24113D" />
                            <text x="420" y="188" text-anchor="middle" fill="#D8B4FE" font-family="JetBrains Mono" font-size="11">Spatial Weight Sharing</text>

                            <!-- Column 3: TabNet Feature Transformer -->
                            <rect x="580" y="10" width="260" height="210" rx="8" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                            <text x="710" y="38" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="13" font-weight="700">3. TABNET (HYBRID)</text>
                            <text x="600" y="70" fill="#E2E8F0" font-family="Inter" font-size="11">• 2 Tầng SHARED: Chia sẻ trọng số</text>
                            <text x="600" y="90" fill="#38BDF8" font-family="Inter" font-size="11">  qua các DECISION STEPS.</text>
                            <text x="600" y="115" fill="#E2E8F0" font-family="Inter" font-size="11">• 2 Tầng INDEP: Trọng số riêng</text>
                            <text x="600" y="135" fill="#FCD34D" font-family="Inter" font-size="11">  để chuyên biệt hóa quy tắc.</text>
                            <rect x="600" y="165" width="220" height="36" rx="4" fill="#0284C7" />
                            <text x="710" y="188" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11" font-weight="700">★ Tiết Kiệm 40% Tham Số!</text>
                        </g>

                        <!-- Bottom Explanation -->
                        <g transform="translate(60, 305)">
                            <rect width="840" height="85" rx="8" fill="#18181B" stroke="#3F3F46" />
                            <text x="20" y="28" fill="#38BDF8" font-family="Inter" font-size="13" font-weight="700">Kết luận cho Intern:</text>
                            <text x="20" y="52" fill="#E4E4E7" font-family="Inter" font-size="12">TabNet kết hợp điểm mạnh của cả hai thế giới: lấy khả năng tiết kiệm tham số của CNN (thông qua 2 tầng Shared) kết hợp với năng lực học quy tắc cục bộ của MLP (thông qua 2 tầng Indep).</text>
                        </g>
                    `;
                    break;

                case 14:
                    // Step 14: Split Block [d[i], a[i]]
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">KHỐI SPLIT: NGUỒN GỐC VECTOR h VÀ CÁCH CHẺ ĐÔI [d[i], a[i]]</text>

                        <g transform="translate(80, 100)">
                            <!-- Vector h [H = N_d + N_a] -->
                            <rect x="0" y="20" width="400" height="90" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2" />
                            <text x="200" y="12" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12">VECTOR h SAU TẦNG 4 [Chiều H = N_d + N_a = 8 Ô]</text>

                            <!-- 8 Cells -->
                            <g transform="translate(15, 35)">
                                <!-- 4 cells d[i] -->
                                <rect x="0" y="0" width="42" height="40" rx="3" fill="#0C2836" stroke="#38BDF8" />
                                <text x="21" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">d₁</text>

                                <rect x="47" y="0" width="42" height="40" rx="3" fill="#0C2836" stroke="#38BDF8" />
                                <text x="68" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">d₂</text>

                                <rect x="94" y="0" width="42" height="40" rx="3" fill="#0C2836" stroke="#38BDF8" />
                                <text x="115" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">d₃</text>

                                <rect x="141" y="0" width="42" height="40" rx="3" fill="#0C2836" stroke="#38BDF8" />
                                <text x="162" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">d_Nd</text>

                                <!-- Divider line -->
                                <line x1="187" y1="-10" x2="187" y2="50" stroke="#EF4444" stroke-width="3" stroke-dasharray="4 4" />

                                <!-- 4 cells a[i] -->
                                <rect x="193" y="0" width="42" height="40" rx="3" fill="#24113D" stroke="#C084FC" />
                                <text x="214" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">a₁</text>

                                <rect x="240" y="0" width="42" height="40" rx="3" fill="#24113D" stroke="#C084FC" />
                                <text x="261" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">a₂</text>

                                <rect x="287" y="0" width="42" height="40" rx="3" fill="#24113D" stroke="#C084FC" />
                                <text x="308" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">a₃</text>

                                <rect x="334" y="0" width="42" height="40" rx="3" fill="#24113D" stroke="#C084FC" />
                                <text x="355" y="25" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="11">a_Na</text>
                            </g>

                            <!-- Branch Arrows -->
                            <path d="M 400 45 L 460 20 L 510 20" fill="none" stroke="#38BDF8" stroke-width="2.5" />
                            <path d="M 400 85 L 460 110 L 510 110" fill="none" stroke="#C084FC" stroke-width="2.5" />

                            <!-- Branch 1: d[i] -->
                            <rect x="510" y="0" width="280" height="50" rx="6" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                            <text x="650" y="25" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">VECTOR d[i] ∈ ℝ^{N_d}</text>
                            <text x="650" y="42" text-anchor="middle" fill="#E2E8F0" font-family="Inter" font-size="10">Phục vụ đưa ra quyết định phân loại</text>

                            <!-- Branch 2: a[i] -->
                            <rect x="510" y="85" width="280" height="50" rx="6" fill="#24113D" stroke="#C084FC" stroke-width="2" />
                            <text x="650" y="110" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="12" font-weight="700">VECTOR a[i] ∈ ℝ^{N_a}</text>
                            <text x="650" y="127" text-anchor="middle" fill="#E2E8F0" font-family="Inter" font-size="10">Dẫn đường chú ý cho bước tiếp theo</text>
                        </g>

                        <!-- Decoupled Explanation -->
                        <g transform="translate(80, 280)">
                            <rect width="800" height="95" rx="8" fill="#131B2E" stroke="#38BDF8" />
                            <text x="20" y="28" fill="#38BDF8" font-family="Inter" font-size="13" font-weight="700">Giải thích tường minh cho Intern:</text>
                            <text x="20" y="52" fill="#E2E8F0" font-family="Inter" font-size="12">• Không có vector thần bí nào cắt đôi nó cả! Mà chính vector $h$ của Tầng 4 được chia thành 2 phần.</text>
                            <text x="20" y="74" fill="#E2E8F0" font-family="Inter" font-size="12">• Tách đôi $[d, a]$ giúp 2 mục tiêu (phân loại và chọn đặc trưng) không bị xung đột gradient với nhau!</text>
                        </g>
                    `;
                    break;

                case 15:
                    // Step 15: The Feedback Journey of a[i]
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">ĐƯỜNG ĐI CỦA a[i]: VÒNG HỒI QUY DẪN ĐƯỜNG CHO STEP [i+1]</text>

                        <g transform="translate(100, 95)">
                            <!-- Step i Feature Transformer -->
                            <rect x="0" y="40" width="190" height="70" rx="8" fill="#131B2E" stroke="#C084FC" stroke-width="2" />
                            <text x="95" y="68" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="12" font-weight="700">FEATURE TR. STEP [i]</text>
                            <text x="95" y="90" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="11">Sinh ra vector a[i]</text>

                            <!-- Looping Feedback Arrow -->
                            <path d="M 190 75 C 290 75, 310 0, 480 0 C 620 0, 650 75, 720 75" fill="none" stroke="#A855F7" stroke-width="3" stroke-dasharray="8 4" />
                            <text x="450" y="25" text-anchor="middle" fill="#D8B4FE" font-family="JetBrains Mono" font-size="12" font-weight="700">VÒNG HỒI QUY: a[i] dẫn đường</text>

                            <!-- Step i+1 Attentive Transformer -->
                            <rect x="540" y="40" width="220" height="70" rx="8" fill="#24113D" stroke="#A855F7" stroke-width="2" />
                            <text x="650" y="68" text-anchor="middle" fill="#D8B4FE" font-family="JetBrains Mono" font-size="12" font-weight="700">ATTENTIVE TR. STEP [i+1]</text>
                            <text x="650" y="90" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="11">Nhận a[i] để tạo mặt nạ M[i+1]</text>
                        </g>

                        <g transform="translate(100, 260)">
                            <rect width="760" height="110" rx="8" fill="#1A1528" stroke="#7C3AED" />
                            <text x="20" y="30" fill="#D8B4FE" font-family="Inter" font-size="13" font-weight="700">Tại sao Attentive Transformer cần a[i]?</text>
                            <text x="20" y="55" fill="#E2E8F0" font-family="Inter" font-size="12">• Vector $a[i]$ tóm tắt toàn bộ ngữ cảnh mà mạng đã học được sau bước $i$.</text>
                            <text x="20" y="77" fill="#E2E8F0" font-family="Inter" font-size="12">• Nhờ có $a[i]$, Attentive Transformer của bước $i+1$ sẽ biết nên ưu tiên chọn đặc trưng nào tiếp theo.</text>
                            <text x="20" y="97" fill="#A855F7" font-family="JetBrains Mono" font-size="11">→ Tạo nên tính liên hoàn tuần tự qua thời gian của TabNet!</text>
                        </g>
                    `;
                    break;

                case 16:
                    // Step 16: The Journey of d[i] through ReLU
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">ĐƯỜNG ĐI CỦA d[i]: BỘ LỌC RELU LOẠI BỎ GIÁ TRỊ ÂM</text>

                        <g transform="translate(100, 100)">
                            <!-- Input Vector d[i] -->
                            <rect x="0" y="10" width="180" height="160" rx="8" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                            <text x="90" y="35" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">Vector d[i] Thô</text>
                            <text x="90" y="70" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="15">d[1] = +2.40</text>
                            <text x="90" y="105" text-anchor="middle" fill="#F87171" font-family="JetBrains Mono" font-size="15">d[2] = -1.50 ❌</text>
                            <text x="90" y="140" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="15">d[3] = +0.80</text>

                            <!-- Arrow to ReLU -->
                            <line x1="190" y1="90" x2="270" y2="90" stroke="#38BDF8" stroke-width="2" />

                            <!-- ReLU Block -->
                            <rect x="270" y="30" width="180" height="120" rx="8" fill="#131B2E" stroke="#38BDF8" stroke-width="2" />
                            <text x="360" y="65" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="13" font-weight="700">HÀM RELU</text>
                            <text x="360" y="95" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="16" font-weight="700">max(0, d[i])</text>
                            <text x="360" y="125" text-anchor="middle" fill="#94A3B8" font-family="Inter" font-size="10">Lọc sạch các giá trị âm</text>

                            <!-- Arrow to Filtered Output -->
                            <line x1="460" y1="90" x2="540" y2="90" stroke="#10B981" stroke-width="2" />

                            <!-- Output Vector Filtered -->
                            <rect x="540" y="10" width="200" height="160" rx="8" fill="#0F2D24" stroke="#10B981" stroke-width="2" />
                            <text x="640" y="35" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="12" font-weight="700">Vector Sau ReLU</text>
                            <text x="640" y="70" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="15" font-weight="700">+2.40 (Giữ nguyên)</text>
                            <text x="640" y="105" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="15" font-weight="700">0.00 (Triệt tiêu số âm)</text>
                            <text x="640" y="140" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="15" font-weight="700">+0.80 (Giữ nguyên)</text>
                        </g>

                        <g transform="translate(100, 290)">
                            <rect width="740" height="95" rx="8" fill="#1E293B" stroke="#475569" />
                            <text x="20" y="28" fill="#38BDF8" font-family="Inter" font-size="13" font-weight="700">Triết lý toán học của phép lọc ReLU:</text>
                            <text x="20" y="52" fill="#E2E8F0" font-family="Inter" font-size="12">• Mỗi Step đóng vai trò như một luật logic. Giá trị âm mang ý nghĩa "không tìm thấy bằng chứng".</text>
                            <text x="20" y="74" fill="#E2E8F0" font-family="Inter" font-size="12">• San bằng số âm về 0 đảm bảo mỗi bước chỉ cộng thêm các bằng chứng tích cực vào kết quả tổng.</text>
                        </g>
                    `;
                    break;

                case 17:
                    // Step 17: Multi-step Sequential Accumulation
                    svg.innerHTML = `
                        <text x="480" y="45" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">NGUỒN GỐC 3 STEP & CƠ CHẾ CỘNG DỒN DECISION AGGREGATION</text>

                        <g transform="translate(100, 85)">
                            <!-- Sequential Steps Container -->
                            <rect x="0" y="15" width="220" height="38" rx="6" fill="#131B2E" stroke="#38BDF8" />
                            <text x="110" y="38" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">Step 1: ReLU(d[1]) = [2.0, 0.0]</text>

                            <text x="110" y="72" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="16">+</text>

                            <rect x="0" y="82" width="220" height="38" rx="6" fill="#131B2E" stroke="#A855F7" />
                            <text x="110" y="105" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="12" font-weight="700">Step 2: ReLU(d[2]) = [0.0, 3.0]</text>

                            <text x="110" y="139" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="16">+</text>

                            <rect x="0" y="149" width="220" height="38" rx="6" fill="#131B2E" stroke="#F59E0B" />
                            <text x="110" y="172" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="12" font-weight="700">Step 3: ReLU(d[3]) = [1.0, 2.0]</text>

                            <!-- Big Sum Drum -->
                            <line x1="230" y1="100" x2="320" y2="100" stroke="#10B981" stroke-width="3" />

                            <circle cx="360" cy="100" r="35" fill="#0F2D24" stroke="#10B981" stroke-width="3" />
                            <text x="360" y="110" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono" font-size="30" font-weight="700">∑</text>

                            <line x1="405" y1="100" x2="490" y2="100" stroke="#10B981" stroke-width="3" />

                            <!-- Output Vector d_out -->
                            <rect x="490" y="60" width="270" height="85" rx="8" fill="#0C2836" stroke="#38BDF8" stroke-width="2.5" />
                            <text x="625" y="90" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="13" font-weight="700">VECTOR TỔNG d_out ∈ ℝ^{N_d}</text>
                            <text x="625" y="122" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="18" font-weight="800">[ 3.0, 5.0 ]</text>
                        </g>

                        <!-- Why 3 Steps Note -->
                        <g transform="translate(100, 290)">
                            <rect width="760" height="95" rx="8" fill="#18181B" stroke="#334155" />
                            <text x="20" y="28" fill="#34D399" font-family="Inter" font-size="13" font-weight="700">Tại sao lại có 3 Step và tại sao dùng phép Cộng (Sum)?</text>
                            <text x="20" y="52" fill="#E2E8F0" font-family="Inter" font-size="12">• TabNet là mô hình lặp tuần tự: mỗi vòng trích xuất một quy tắc và nhả ra một vector $d[i]$.</text>
                            <text x="20" y="74" fill="#E2E8F0" font-family="Inter" font-size="12">• Phép cộng (Sum) giúp kích thước $\mathbf{d}_{\text{out}}$ luôn cố định ở $N_d$, không bao giờ bị phình to như Concat!</text>
                        </g>
                    `;
                    break;

                case 18:
                    // Step 18: Linear Head & Concrete Softmax Calculation
                    svg.innerHTML = `
                        <text x="480" y="40" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="12" letter-spacing="1">TẦNG PHÂN LOẠI TUYẾN TÍNH W_final & PHÁN QUYẾT SOFTMAX</text>

                        <g transform="translate(60, 75)">
                            <!-- Vector d_out -->
                            <rect x="0" y="30" width="130" height="90" rx="8" fill="#0C2836" stroke="#38BDF8" stroke-width="2" />
                            <text x="65" y="60" text-anchor="middle" fill="#38BDF8" font-family="JetBrains Mono" font-size="12" font-weight="700">d_out</text>
                            <text x="65" y="90" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="16" font-weight="700">[ 3.0, 5.0 ]</text>

                            <!-- Multiply -->
                            <text x="160" y="80" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="20">×</text>

                            <!-- W_final matrix with concrete weights -->
                            <rect x="190" y="15" width="180" height="120" rx="8" fill="#1E293B" stroke="#C084FC" stroke-width="2" />
                            <text x="280" y="42" text-anchor="middle" fill="#C084FC" font-family="JetBrains Mono" font-size="12" font-weight="700">MA TRẬN W_final</text>
                            <text x="280" y="75" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">[ +1.0, -0.5 ]</text>
                            <text x="280" y="105" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="13">[ -0.5, +1.0 ]</text>

                            <!-- Equals -->
                            <text x="400" y="80" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="20">=</text>

                            <!-- Logits Box -->
                            <rect x="430" y="20" width="160" height="110" rx="8" fill="#131B2E" stroke="#F59E0B" stroke-width="2" />
                            <text x="510" y="50" text-anchor="middle" fill="#FCD34D" font-family="JetBrains Mono" font-size="12" font-weight="700">LOGITS (z)</text>
                            <text x="510" y="80" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z₁ = +0.50</text>
                            <text x="510" y="108" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="14">z₂ = +3.50</text>

                            <!-- Softmax Arrow -->
                            <line x1="600" y1="75" x2="650" y2="75" stroke="#10B981" stroke-width="2" />

                            <!-- Softmax Prediction Box with explicit Fraction Formula -->
                            <rect x="650" y="10" width="210" height="135" rx="8" fill="#0B132B" stroke="#10B981" stroke-width="2" />
                            <text x="755" y="35" text-anchor="middle" fill="#10B981" font-family="JetBrains Mono" font-size="12" font-weight="700">XÁC SUẤT SOFTMAX</text>
                            
                            <text x="670" y="65" fill="#94A3B8" font-family="JetBrains Mono" font-size="11">Class 1: 4.74%</text>
                            <rect x="670" y="72" width="170" height="8" rx="4" fill="#1E293B" />
                            <rect x="670" y="72" width="8" height="8" rx="4" fill="#EF4444" />

                            <text x="670" y="102" fill="#34D399" font-family="JetBrains Mono" font-size="11" font-weight="700">Class 2: 95.26% ★</text>
                            <rect x="670" y="110" width="170" height="10" rx="5" fill="#1E293B" />
                            <rect x="670" y="110" width="162" height="10" rx="5" fill="#10B981" />
                        </g>

                        <!-- Mathematical Proof Box of Softmax Calculation -->
                        <g transform="translate(60, 260)">
                            <rect width="840" height="115" rx="8" fill="#0C2836" stroke="#38BDF8" />
                            <text x="20" y="28" fill="#38BDF8" font-family="Inter" font-size="13" font-weight="700">Công thức tính tay chi tiết của hàm Softmax:</text>
                            <text x="20" y="55" fill="#E2E8F0" font-family="JetBrains Mono" font-size="12">P(Class 1) = e^{0.50} / (e^{0.50} + e^{3.50}) = 1.649 / (1.649 + 33.115) = 4.74%</text>
                            <text x="20" y="80" fill="#34D399" font-family="JetBrains Mono" font-size="12" font-weight="700">P(Class 2) = e^{3.50} / (e^{0.50} + e^{3.50}) = 33.115 / 34.764 = 95.26% ★</text>
                            <text x="20" y="102" fill="#A7F3D0" font-family="Inter" font-size="11">→ Mô hình hoàn thành phân loại: Mẫu dữ liệu thuộc Lớp 2 với xác suất 95.26%!</text>
                        </g>
                    `;
                    break;
            }
        }
    }

    // =========================================================================
    // 5. BOOTSTRAP ON LOAD
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        window.tabNetMonitor = new TabNetVideoMonitor();
    });

})();
