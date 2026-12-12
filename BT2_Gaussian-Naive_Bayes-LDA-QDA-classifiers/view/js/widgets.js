/**
 * WIDGETS.JS - 3 Interactive Academic Simulators
 * 1. PCA 2D Dimension Reduction & Rotation Simulator
 * 2. Fisher LDA vs PCA Projection Simulator
 * 3. GNB vs LDA vs QDA Interactive Decision Boundary Simulator (BT2 Setup)
 * Course: CSS229 - Machine Learning Theory & Algorithms (UIT)
 */

window.AppWidgets = (function() {

  // --- WIDGET 1: PCA 2D PROJECTION SIMULATOR ---
  function initPCAWidget(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">
          <i class="fa-solid fa-arrows-spin text-indigo-600"></i>
          Mô Phỏng Trực Quan 1: Cực Đại Hóa Phương Sai Chiếu Trong PCA
        </div>
        <span class="widget-badge">Interactive 2D Canvas</span>
      </div>
      <div class="widget-layout">
        <div class="widget-canvas-wrapper">
          <canvas id="pca-canvas" class="widget-canvas" width="600" height="400"></canvas>
          <div class="canvas-legend">
            <div class="legend-item"><span class="legend-dot" style="background:#60a5fa"></span> Điểm dữ liệu gốc x_i</div>
            <div class="legend-item"><span class="legend-dot" style="background:#f43f5e"></span> Trục chiếu dim_v</div>
            <div class="legend-item"><span class="legend-dot" style="background:#34d399"></span> Hình chiếu z_i</div>
          </div>
        </div>
        <div class="widget-controls-panel">
          <div class="control-group">
            <div class="control-label">
              <span>Góc quay của trục chiếu &theta;</span>
              <span id="pca-angle-val" class="val-display">30&deg;</span>
            </div>
            <input type="range" id="pca-angle-slider" class="slider-custom" min="0" max="180" value="30">
          </div>
          <button id="btn-pca-auto-align" class="btn-action-primary">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            Tự Động Căn Về Vector Riêng v_1
          </button>
          <div class="widget-stats-grid">
            <div class="widget-stat-box">
              <div class="stat-label">Phương sai chiếu I(u)</div>
              <div id="pca-var-val" class="stat-value highlight-blue">0.00</div>
            </div>
            <div class="widget-stat-box">
              <div class="stat-label">Tỷ lệ giải thích EVR</div>
              <div id="pca-evr-val" class="stat-value highlight-green">0.0%</div>
            </div>
          </div>
          <div style="font-size:0.78rem; color:#64748b; line-height:1.45;">
            <i class="fa-solid fa-lightbulb text-amber-500"></i>
            <strong>Góc nhìn trực quan:</strong> Khi xoay trục chiếu, hãy chú ý các vạch xanh lá (hình chiếu). Khi trục quay trùng với trục dài của đám mây elip ($v_1$), phương sai chiếu $u^T S u$ đạt đỉnh cao nhất!
          </div>
        </div>
      </div>
    `;

    // Synthetic Data: Elongated Gaussian cloud rotated by ~40 deg
    const N = 80;
    const trueAngle = 38 * Math.PI / 180;
    const s1 = 110, s2 = 28;
    const points = [];
    let sumX = 0, sumY = 0;

    // Fixed pseudorandom seed
    let seed = 12345;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    function randn() {
      let u = 0, v = 0;
      while (u === 0) u = rand();
      while (v === 0) v = rand();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    for (let i = 0; i < N; i++) {
      const u1 = randn() * s1;
      const u2 = randn() * s2;
      const x = u1 * Math.cos(trueAngle) - u2 * Math.sin(trueAngle);
      const y = u1 * Math.sin(trueAngle) + u2 * Math.cos(trueAngle);
      points.push({ x, y });
      sumX += x; sumY += y;
    }

    // Mean-center
    const meanX = sumX / N;
    const meanY = sumY / N;
    points.forEach(p => { p.x -= meanX; p.y -= meanY; });

    // Covariance matrix
    let sXX = 0, sYY = 0, sXY = 0;
    points.forEach(p => {
      sXX += p.x * p.x;
      sYY += p.y * p.y;
      sXY += p.x * p.y;
    });
    sXX /= N; sYY /= N; sXY /= N;
    const totalInertia = sXX + sYY;

    // Analytical optimal eigenvector angle
    const optimalAngleRad = 0.5 * Math.atan2(2 * sXY, sXX - sYY);
    const optimalAngleDeg = Math.round((optimalAngleRad * 180 / Math.PI + 180) % 180);

    const canvas = document.getElementById("pca-canvas");
    const ctx = canvas.getContext("2d");
    const slider = document.getElementById("pca-angle-slider");
    const angleVal = document.getElementById("pca-angle-val");
    const varVal = document.getElementById("pca-var-val");
    const evrVal = document.getElementById("pca-evr-val");
    const btnAuto = document.getElementById("btn-pca-auto-align");

    function renderPCA() {
      const angleDeg = parseFloat(slider.value);
      angleVal.innerHTML = `${angleDeg}&deg;`;
      const theta = angleDeg * Math.PI / 180;
      const vx = Math.cos(theta);
      const vy = Math.sin(theta);

      // Projected variance u^T S u
      const projVar = vx * vx * sXX + 2 * vx * vy * sXY + vy * vy * sYY;
      const evr = (projVar / totalInertia) * 100;

      varVal.textContent = projVar.toFixed(1);
      evrVal.textContent = `${evr.toFixed(1)}%`;

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Draw coordinate grid
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy); ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
      ctx.stroke();

      // Draw rotating projection axis (Line through origin)
      const r = Math.max(w, h);
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - vx * r, cy - vy * r);
      ctx.lineTo(cx + vx * r, cy + vy * r);
      ctx.stroke();

      // Draw points and their projections
      points.forEach(p => {
        const px = cx + p.x;
        const py = cy - p.y; // invert Y for screen coords

        // Scalar projection: z = x*vx + y*vy
        const z = p.x * vx + p.y * vy;
        const projX = cx + z * vx;
        const projY = cy - z * vy;

        // Projection line (gray dashed)
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.setLineDash([2, 3]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(projX, projY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Projected point on axis (Emerald)
        ctx.fillStyle = "#34d399";
        ctx.beginPath();
        ctx.arc(projX, projY, 3, 0, 2 * Math.PI);
        ctx.fill();

        // Original point (Blue)
        ctx.fillStyle = "#60a5fa";
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, 2 * Math.PI);
        ctx.fill();
      });
    }

    slider.addEventListener("input", renderPCA);
    btnAuto.addEventListener("click", () => {
      slider.value = optimalAngleDeg;
      renderPCA();
    });

    renderPCA();
  }

  // --- WIDGET 2: FISHER LDA VS PCA PROJECTION SIMULATOR ---
  function initFisherLDAWidget(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">
          <i class="fa-solid fa-code-compare text-emerald-600"></i>
          Mô Phỏng Trực Quan 2: So Sánh Trục Chiếu PCA vs Fisher LDA
        </div>
        <span class="widget-badge">Classification vs Variance</span>
      </div>
      <div class="widget-layout">
        <div class="widget-canvas-wrapper">
          <canvas id="fisher-canvas" class="widget-canvas" width="600" height="400"></canvas>
          <div class="canvas-legend">
            <div class="legend-item"><span class="legend-dot" style="background:#f43f5e"></span> Lớp 1 (Class Red)</div>
            <div class="legend-item"><span class="legend-dot" style="background:#3b82f6"></span> Lớp 2 (Class Blue)</div>
            <div class="legend-item"><span class="legend-dot" style="background:#eab308"></span> Trục chiếu đang chọn</div>
          </div>
        </div>
        <div class="widget-controls-panel">
          <div class="control-group">
            <div class="control-label">Chọn Trục Chiếu Phân Tích:</div>
            <div class="btn-group-toggle">
              <button id="btn-mode-pca" class="btn-toggle active">Trục PCA</button>
              <button id="btn-mode-lda" class="btn-toggle">Trục Fisher LDA</button>
            </div>
          </div>
          <div class="widget-stat-box">
            <div class="stat-label">Kết Quả Phân Tách 1D</div>
            <div id="fisher-result-desc" style="font-size:0.85rem; font-weight:700; color:#e11d48; margin-top:4px;">
              Bị Chồng Lấn Nặng (Overlap)!
            </div>
          </div>
          <div id="fisher-explanation-box" style="font-size:0.82rem; color:#334155; line-height:1.55; background:#ffffff; border:1px solid #e2e8f0; padding:12px; border-radius:8px;">
            <strong>Trục PCA:</strong> PCA chỉ quan sát phương sai toàn cục $V$ mà không biết nhãn lớp. Nó chiếu dọc theo chiều dài nhất của dữ liệu, làm hai lớp đỏ và xanh bị dẫm đạp đè lên nhau!
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById("fisher-canvas");
    const ctx = canvas.getContext("2d");
    const btnPCA = document.getElementById("btn-mode-pca");
    const btnLDA = document.getElementById("btn-mode-lda");
    const resultDesc = document.getElementById("fisher-result-desc");
    const explBox = document.getElementById("fisher-explanation-box");

    let currentMode = "pca";

    // Two parallel elongated clusters that overlap when projected on main elongation axis
    const class1 = [];
    const class2 = [];
    const N = 50;

    let seed = 54321;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    function randn() {
      let u = 0, v = 0;
      while (u === 0) u = rand();
      while (v === 0) v = rand();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    // Elongated along 45 deg, but separated perpendicularly
    for (let i = 0; i < N; i++) {
      const l = randn() * 110;
      const w = randn() * 16;
      // Class 1 shifted by (-40, +40)
      class1.push({
        x: l * 0.707 - w * 0.707 - 35,
        y: l * 0.707 + w * 0.707 + 35
      });
      // Class 2 shifted by (+40, -40)
      class2.push({
        x: l * 0.707 - w * 0.707 + 35,
        y: l * 0.707 + w * 0.707 - 35
      });
    }

    // PCA direction is ~ 45 deg
    const pcaAngle = 45 * Math.PI / 180;
    // Fisher LDA direction is perpendicular ~ 135 deg
    const ldaAngle = 135 * Math.PI / 180;

    function renderFisher() {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy); ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
      ctx.stroke();

      const angle = (currentMode === "pca") ? pcaAngle : ldaAngle;
      const vx = Math.cos(angle);
      const vy = Math.sin(angle);

      // Draw axis
      ctx.strokeStyle = "#eab308";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - vx * 300, cy - vy * 300);
      ctx.lineTo(cx + vx * 300, cy + vy * 300);
      ctx.stroke();

      // Draw points & projections
      function drawClass(points, colPoint, colProj) {
        points.forEach(p => {
          const px = cx + p.x;
          const py = cy - p.y;
          const z = p.x * vx + p.y * vy;
          const projX = cx + z * vx;
          const projY = cy - z * vy;

          // Projection line
          ctx.strokeStyle = "rgba(148, 163, 184, 0.15)";
          ctx.setLineDash([2, 2]);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(projX, projY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Projected point
          ctx.fillStyle = colProj;
          ctx.beginPath();
          ctx.arc(projX, projY, 3, 0, 2 * Math.PI);
          ctx.fill();

          // Original point
          ctx.fillStyle = colPoint;
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, 2 * Math.PI);
          ctx.fill();
        });
      }

      drawClass(class1, "#f43f5e", "#fb7185");
      drawClass(class2, "#3b82f6", "#60a5fa");

      if (currentMode === "pca") {
        resultDesc.innerHTML = `<span style="color:#e11d48;"><i class="fa-solid fa-triangle-exclamation"></i> Chồng Lấn Nặng (Overlap)!</span>`;
        explBox.innerHTML = `<strong>Trục PCA (&theta; = 45&deg;):</strong> PCA chỉ tối đa hóa phương sai toàn cục $V$. Nó chọn hướng dài nhất của toàn bộ đám mây, khiến bóng chiếu của hai lớp đè bẹp lên nhau, làm mất khả năng phân loại.`;
      } else {
        resultDesc.innerHTML = `<span style="color:#059669;"><i class="fa-solid fa-circle-check"></i> Tách Rời Hoàn Hảo (100% Separable)!</span>`;
        explBox.innerHTML = `<strong>Trục Fisher LDA (&theta; = 135&deg;):</strong> Fisher LDA tìm hướng cực đại hóa tỷ số $\\frac{u^T B u}{u^T W u}$. Nó chiếu vuông góc với hướng dài, ép hai lớp co hẹp lại và đẩy tâm của hai lớp ra xa nhau nhất!`;
      }
    }

    btnPCA.addEventListener("click", () => {
      currentMode = "pca";
      btnPCA.classList.add("active");
      btnLDA.classList.remove("active");
      renderFisher();
    });

    btnLDA.addEventListener("click", () => {
      currentMode = "lda";
      btnLDA.classList.add("active");
      btnPCA.classList.remove("active");
      renderFisher();
    });

    renderFisher();
  }

  // --- WIDGET 3: GNB VS LDA VS QDA INTERACTIVE DECISION BOUNDARY SIMULATOR ---
  function initBayesDecisionWidget(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="widget-header">
        <div class="widget-title">
          <i class="fa-solid fa-layer-group text-purple-600"></i>
          Mô Phỏng Trực Quan 3: Biên Quyết Định GNB vs LDA vs QDA (Theo Thiết Kế BT2)
        </div>
        <span class="widget-badge">BT2 Lab Simulator</span>
      </div>
      <div class="widget-layout">
        <div class="widget-canvas-wrapper">
          <canvas id="bayes-canvas" class="widget-canvas" width="600" height="400"></canvas>
          <div class="canvas-legend">
            <div class="legend-item"><span class="legend-dot" style="background:#f43f5e"></span> Lớp 1 (&mu;_1)</div>
            <div class="legend-item"><span class="legend-dot" style="background:#10b981"></span> Lớp 2 (&mu;_2 - tham số A, B)</div>
            <div class="legend-item"><span class="legend-dot" style="background:#3b82f6"></span> Lớp 3 (&mu;_3)</div>
          </div>
        </div>
        <div class="widget-controls-panel">
          <div class="control-group">
            <div class="control-label">Chọn Mô Hình Phân Lớp:</div>
            <div class="btn-group-toggle">
              <button id="btn-model-gnb" class="btn-toggle">GNB</button>
              <button id="btn-model-lda" class="btn-toggle active">LDA</button>
              <button id="btn-model-qda" class="btn-toggle">QDA</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label">
              <span>Tham số A (Độ co dãn trục X)</span>
              <span id="param-a-val" class="val-display">3.0</span>
            </div>
            <input type="range" id="param-a-slider" class="slider-custom" min="1" max="8" step="0.5" value="3">
          </div>
          <div class="control-group">
            <div class="control-label">
              <span>Tham số B (Độ co dãn trục Y)</span>
              <span id="param-b-val" class="val-display">5.0</span>
            </div>
            <input type="range" id="param-b-slider" class="slider-custom" min="1" max="8" step="0.5" value="5">
          </div>
          <div id="bayes-model-desc" style="font-size:0.82rem; color:#334155; line-height:1.5; background:#ffffff; border:1px solid #e2e8f0; padding:12px; border-radius:8px;">
            <strong>Mô hình LDA:</strong> Dùng chung 1 ma trận hiệp phương sai gộp $W$. Cả 3 lớp có cùng hình dạng elip. Biên quyết định là các <strong>đường thẳng tuyến tính</strong>!
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById("bayes-canvas");
    const ctx = canvas.getContext("2d");
    const btnGNB = document.getElementById("btn-model-gnb");
    const btnLDA = document.getElementById("btn-model-lda");
    const btnQDA = document.getElementById("btn-model-qda");
    const sliderA = document.getElementById("param-a-slider");
    const sliderB = document.getElementById("param-b-slider");
    const valA = document.getElementById("param-a-val");
    const valB = document.getElementById("param-b-val");
    const descBox = document.getElementById("bayes-model-desc");

    let currentModel = "lda";

    // 3 Classes Centers
    const mu1 = { x: -80, y: -60 };
    const mu2 = { x: 70, y: -40 };
    const mu3 = { x: 0, y: 80 };

    function renderBayes() {
      const A = parseFloat(sliderA.value);
      const B = parseFloat(sliderB.value);
      valA.textContent = A.toFixed(1);
      valB.textContent = B.toFixed(1);

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Draw Decision Background Grid (coarse 6x6 blocks for performance)
      const step = 6;
      const imgData = ctx.createImageData(w, h);
      const buf = new Uint32Array(imgData.data.buffer);

      // Define covariances based on model
      // Class 1 Cov: [[2, 0.5], [0.5, 2]]
      // Class 2 Cov: [[A, 0], [0, B]]
      // Class 3 Cov: [[2.5, -0.8], [-0.8, 2.5]]
      let c1_11 = 2500, c1_22 = 2500, c1_12 = 800;
      let c2_11 = A * 1200, c2_22 = B * 1200, c2_12 = 0;
      let c3_11 = 3000, c3_22 = 3000, c3_12 = -1000;

      if (currentModel === "gnb") {
        // GNB forces off-diagonals to 0
        c1_12 = 0;
        c3_12 = 0;
      } else if (currentModel === "lda") {
        // LDA averages all covariances
        const p11 = (c1_11 + c2_11 + c3_11) / 3;
        const p22 = (c1_22 + c2_22 + c3_22) / 3;
        const p12 = (c1_12 + c2_12 + c3_12) / 3;
        c1_11 = c2_11 = c3_11 = p11;
        c1_22 = c2_22 = c3_22 = p22;
        c1_12 = c2_12 = c3_12 = p12;
      }

      function getDelta(px, py, mx, my, s11, s22, s12) {
        const dx = px - mx;
        const dy = py - my;
        const det = s11 * s22 - s12 * s12;
        if (det <= 0) return -999999;
        const inv11 = s22 / det;
        const inv22 = s11 / det;
        const inv12 = -s12 / det;
        const maha = dx * dx * inv11 + dy * dy * inv22 + 2 * dx * dy * inv12;
        return -0.5 * Math.log(det) - 0.5 * maha;
      }

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const px = x - cx;
          const py = cy - y;

          const d1 = getDelta(px, py, mu1.x, mu1.y, c1_11, c1_22, c1_12);
          const d2 = getDelta(px, py, mu2.x, mu2.y, c2_11, c2_22, c2_12);
          const d3 = getDelta(px, py, mu3.x, mu3.y, c3_11, c3_22, c3_12);

          // Color tint for winner
          let color = 0xff1e1b4b;
          if (d1 >= d2 && d1 >= d3) color = 0x33f43f5e; // red tint
          else if (d2 >= d1 && d2 >= d3) color = 0x3310b981; // green tint
          else color = 0x333b82f6; // blue tint

          for (let dy = 0; dy < step && (y + dy) < h; dy++) {
            for (let dx = 0; dx < step && (x + dx) < w; dx++) {
              buf[(y + dy) * w + (x + dx)] = color;
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);

      // Function to draw ellipse contour for covariance
      function drawCovEllipse(mx, my, s11, s22, s12, strokeCol) {
        ctx.save();
        ctx.translate(cx + mx, cy - my);
        const tr = s11 + s22;
        const det = s11 * s22 - s12 * s12;
        const diff = Math.sqrt(Math.max(0, (s11 - s22) * (s11 - s22) + 4 * s12 * s12));
        const l1 = (tr + diff) / 2;
        const l2 = (tr - diff) / 2;
        const angle = 0.5 * Math.atan2(2 * s12, s11 - s22);

        ctx.rotate(-angle);
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.sqrt(Math.max(1, l1)), Math.sqrt(Math.max(1, l2)), 0, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.fillStyle = strokeCol;
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
      }

      drawCovEllipse(mu1.x, mu1.y, c1_11, c1_22, c1_12, "#f43f5e");
      drawCovEllipse(mu2.x, mu2.y, c2_11, c2_22, c2_12, "#10b981");
      drawCovEllipse(mu3.x, mu3.y, c3_11, c3_22, c3_12, "#3b82f6");

      // Update description text
      if (currentModel === "gnb") {
        descBox.innerHTML = `<strong>Mô hình Gaussian Naive Bayes (GNB):</strong> Ép hiệp phương sai ngoài đường chéo bằng 0. Các đường elip luôn <strong>đứng thẳng hoặc nằm ngang</strong> (song song với trục Oxy). Đường biên là các <strong>đường cong bậc 2</strong>.`;
      } else if (currentModel === "lda") {
        descBox.innerHTML = `<strong>Mô hình Linear Discriminant Analysis (LDA):</strong> Dùng chung 1 ma trận hiệp phương sai gộp $W$. Cả 3 lớp có các elip <strong>cùng kích thước và cùng góc nghiêng</strong>. Biên quyết định là các <strong>đường thẳng tuyến tính</strong> tuyệt đối!`;
      } else {
        descBox.innerHTML = `<strong>Mô hình Quadratic Discriminant Analysis (QDA):</strong> Mỗi lớp tự do sở hữu ma trận $\\Sigma_k$ riêng. Elip của lớp 2 co dãn linh hoạt theo tham số A, B. Biên quyết định là các <strong>đường cong parabol/hyperbol uốn lượn</strong> linh hoạt!`;
      }
    }

    btnGNB.addEventListener("click", () => {
      currentModel = "gnb";
      btnGNB.classList.add("active");
      btnLDA.classList.remove("active");
      btnQDA.classList.remove("active");
      renderBayes();
    });

    btnLDA.addEventListener("click", () => {
      currentModel = "lda";
      btnLDA.classList.add("active");
      btnGNB.classList.remove("active");
      btnQDA.classList.remove("active");
      renderBayes();
    });

    btnQDA.addEventListener("click", () => {
      currentModel = "qda";
      btnQDA.classList.add("active");
      btnGNB.classList.remove("active");
      btnLDA.classList.remove("active");
      renderBayes();
    });

    sliderA.addEventListener("input", renderBayes);
    sliderB.addEventListener("input", renderBayes);

    renderBayes();
  }

  return {
    initPCAWidget,
    initFisherLDAWidget,
    initBayesDecisionWidget
  };
})();
