/**
 * Bias-Variance Tradeoff Explorer & Lab
 * Course: CSS229 - Machine Learning Theory & Algorithms (UIT)
 */

// Data storage loaded from data.json or fallback
let appData = null;
let currentChart1 = null;
let currentChart2 = null;
let currentChart3 = null;
let threeScene = null, threeCamera = null, threeRenderer = null, threeMesh = null;

// Initialization
document.addEventListener("DOMContentLoaded", async () => {
  setupTabs();
  setupSlideModal();
  await loadData();
  initMathRendering();
  initInteractiveCharts();
  init3DVisualizer();
});

// Setup MathJax / KaTeX rendering
function initMathRendering() {
  if (window.renderMathInElement) {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    });
  } else {
    setTimeout(initMathRendering, 150);
  }
}

// Re-render math when switching tabs
function triggerMathRefresh() {
  setTimeout(() => {
    initMathRendering();
  }, 50);
}

// Tab Switching
function setupTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active', 'text-blue-600', 'border-blue-600', 'bg-blue-50/50'));
      tabPanes.forEach(p => p.classList.add('hidden'));

      btn.classList.add('active', 'text-blue-600', 'border-blue-600', 'bg-blue-50/50');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.remove('hidden');
      }

      triggerMathRefresh();

      // Trigger resize for 3D visualizer if Lab tab is clicked
      if (targetId === 'tab-lab' && threeRenderer) {
        setTimeout(onWindowResizeThree, 100);
      }
    });
  });
}

// Load data from window.APP_DATA or fetch fallback
async function loadData() {
  if (window.APP_DATA) {
    appData = window.APP_DATA;
    return;
  }
  try {
    const res = await fetch('data.json');
    if (res.ok) {
      appData = await res.json();
    } else {
      throw new Error("Cannot fetch data.json");
    }
  } catch (err) {
    console.warn("Using fallback client-side generated math data:", err);
    generateFallbackData();
  }
}

function generateFallbackData() {
  const x_dense = [];
  const f_dense = [];
  for (let i = 0; i <= 100; i++) {
    const x = i / 100;
    x_dense.push(x);
    f_dense.push(Math.sin(1 + x * x));
  }
  appData = {
    x_dense,
    f_dense,
    slide_errors: {
      '1': { ein: 0.00147, eout: 0.00215 },
      '2': { ein: 0.00093, eout: 0.00137 },
      '3': { ein: 0.00029, eout: 0.00081 },
      '4': { ein: 0.00012, eout: 0.00116 },
      '5': { ein: 0.00011, eout: 0.00110 },
      '6': { ein: 0.00007, eout: 0.00108 },
      '7': { ein: 0.00004, eout: 0.00118 },
      '8': { ein: 0.00003, eout: 0.00151 },
      '9': { ein: 0.00000, eout: 0.00231 }
    }
  };
}

// Setup Slide Modal
function setupSlideModal() {
  const modal = document.getElementById('slide-modal');
  const modalImg = document.getElementById('modal-slide-img');
  const modalTitle = document.getElementById('modal-slide-title');
  const closeBtn = document.getElementById('modal-close-btn');

  document.querySelectorAll('.view-slide-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const slideNum = btn.getAttribute('data-slide');
      const title = btn.getAttribute('data-title') || `Slide ${slideNum}`;
      modalImg.src = `assets/slides/slide_${slideNum}.png`;
      modalTitle.textContent = title;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }
}

// Setup Interactive Charts
function initInteractiveCharts() {
  initFitChart();
  initVarianceComparisonChart();
  initTradeoffCurveChart();
}

// 1. Single Model Interactive Fit Chart
function initFitChart() {
  const ctx = document.getElementById('fitCanvas');
  if (!ctx || !appData) return;

  const datasetSelect = document.getElementById('selectDataset');
  const degreeSelect = document.getElementById('selectDegree');

  function updateChart() {
    const dsName = datasetSelect ? datasetSelect.value : 'D1';
    const deg = degreeSelect ? degreeSelect.value : '3';
    const ds = appData.datasets ? appData.datasets[dsName] : null;

    const datasetsList = [
      {
        label: 'Target Function: f(x) = sin(1 + x²)',
        data: appData.x_dense.map((x, i) => ({ x: x, y: appData.f_dense[i] })),
        borderColor: '#94a3b8',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0,
        type: 'line',
        order: 3
      }
    ];

    if (ds) {
      datasetsList.push({
        label: `In-sample (Train) - 10 điểm (o)`,
        data: ds.x_train.map((x, i) => ({ x: x, y: ds.y_train[i] })),
        backgroundColor: '#2563eb',
        borderColor: '#1d4ed8',
        pointRadius: 6,
        pointHoverRadius: 8,
        type: 'scatter',
        order: 1
      });

      datasetsList.push({
        label: `Out-of-sample (Test) - 10 điểm (+)`,
        data: ds.x_test.map((x, i) => ({ x: x, y: ds.y_test[i] })),
        backgroundColor: '#ef4444',
        borderColor: '#dc2626',
        pointStyle: 'crossRot',
        pointRadius: 7,
        pointHoverRadius: 9,
        type: 'scatter',
        order: 1
      });

      if (ds.models && ds.models[deg]) {
        datasetsList.push({
          label: `Polynomial Degree ${deg} Fit`,
          data: appData.x_dense.map((x, i) => ({ x: x, y: ds.models[deg].y_dense[i] })),
          borderColor: deg == 9 ? '#dc2626' : (deg <= 2 ? '#f59e0b' : '#0284c7'),
          borderWidth: 2.5,
          pointRadius: 0,
          type: 'line',
          order: 2
        });

        // Update stats badge
        const badgeEin = document.getElementById('statEin');
        const badgeEout = document.getElementById('statEout');
        const badgeStatus = document.getElementById('statStatus');
        if (badgeEin) badgeEin.textContent = ds.models[deg].ein.toFixed(5);
        if (badgeEout) badgeEout.textContent = ds.models[deg].eout.toFixed(5);
        if (badgeStatus) {
          if (deg == 1 || deg == 2) {
            badgeStatus.textContent = 'Underfitting (Bias cao, Variance thấp)';
            badgeStatus.className = 'font-semibold text-amber-600';
          } else if (deg == 3 || deg == 4 || deg == 5) {
            badgeStatus.textContent = 'Okayfit / Optimal (Cân bằng tốt nhất)';
            badgeStatus.className = 'font-semibold text-emerald-600';
          } else {
            badgeStatus.textContent = 'Overfitting (Bias thấp, Variance bùng nổ!)';
            badgeStatus.className = 'font-semibold text-rose-600';
          }
        }
      }
    }

    if (currentChart1) {
      currentChart1.destroy();
    }

    currentChart1 = new Chart(ctx, {
      type: 'line',
      data: { datasets: datasetsList },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Be Vietnam Pro' } } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: (x: ${ctx.parsed.x.toFixed(3)}, y: ${ctx.parsed.y.toFixed(3)})`
            }
          }
        },
        scales: {
          x: {
            type: 'linear',
            min: 0,
            max: 1.0,
            title: { display: true, text: 'Input variable x ∈ [0, 1]' }
          },
          y: {
            min: 0.65,
            max: 1.15,
            title: { display: true, text: 'Target variable y' }
          }
        }
      }
    });
  }

  if (datasetSelect) datasetSelect.addEventListener('change', updateChart);
  if (degreeSelect) degreeSelect.addEventListener('change', updateChart);
  updateChart();
}

// 2. Variance Comparison Chart (Superimposing D1, D2, D3 curves like Slide 68)
function initVarianceComparisonChart() {
  const ctx = document.getElementById('varianceCanvas');
  if (!ctx || !appData || !appData.datasets) return;

  const degreeRadioBtns = document.querySelectorAll('input[name="varDegreeRadio"]');

  function updateVarianceChart(selectedDeg) {
    const ds1 = appData.datasets['D1'];
    const ds2 = appData.datasets['D2'];
    const ds3 = appData.datasets['D3'];

    const datasetsList = [
      {
        label: 'Target Signal f(x)',
        data: appData.x_dense.map((x, i) => ({ x: x, y: appData.f_dense[i] })),
        borderColor: '#cbd5e1',
        borderWidth: 2,
        pointRadius: 0,
        type: 'line'
      },
      {
        label: `Model trên D1 (Bậc ${selectedDeg})`,
        data: appData.x_dense.map((x, i) => ({ x: x, y: ds1.models[selectedDeg].y_dense[i] })),
        borderColor: '#3b82f6',
        borderWidth: 2,
        pointRadius: 0,
        type: 'line'
      },
      {
        label: `Model trên D2 (Bậc ${selectedDeg})`,
        data: appData.x_dense.map((x, i) => ({ x: x, y: ds2.models[selectedDeg].y_dense[i] })),
        borderColor: '#10b981',
        borderWidth: 2,
        pointRadius: 0,
        type: 'line'
      },
      {
        label: `Model trên D3 (Bậc ${selectedDeg})`,
        data: appData.x_dense.map((x, i) => ({ x: x, y: ds3.models[selectedDeg].y_dense[i] })),
        borderColor: '#f59e0b',
        borderWidth: 2,
        pointRadius: 0,
        type: 'line'
      }
    ];

    const noteEl = document.getElementById('varianceNote');
    if (noteEl) {
      if (selectedDeg == '1') {
        noteEl.innerHTML = `<span class="text-emerald-700 font-semibold">Bậc 1 (Linear):</span> 3 đường fit từ D1, D2, D3 rất gần nhau $\\implies$ <strong>Variance THẤP (Ổn định)</strong>, nhưng cách xa hàm thực tế $\\implies$ <strong>Bias CAO</strong>.`;
      } else if (selectedDeg == '3') {
        noteEl.innerHTML = `<span class="text-blue-700 font-semibold">Bậc 3 (Cubic):</span> 3 đường cong đều bám sát hàm thực tế và chênh lệch nhau rất ít $\\implies$ <strong>Cân bằng lý tưởng (Bias thấp & Variance thấp)</strong>!`;
      } else {
        noteEl.innerHTML = `<span class="text-rose-700 font-semibold">Bậc 9 (Nonic):</span> 3 đường cong văng ra các hướng hoàn toàn khác nhau, uốn lượn dữ dội $\\implies$ <strong>Variance CỰC KỲ CAO (Bất ổn định)</strong>! Mô hình cực kỳ nhạy cảm với mẫu train.`;
      }
      initMathRendering();
    }

    if (currentChart2) {
      currentChart2.destroy();
    }

    currentChart2 = new Chart(ctx, {
      type: 'line',
      data: { datasets: datasetsList },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Be Vietnam Pro' } } }
        },
        scales: {
          x: { type: 'linear', min: 0, max: 1.0, title: { display: true, text: 'x ∈ [0, 1]' } },
          y: { min: 0.65, max: 1.15, title: { display: true, text: 'y' } }
        }
      }
    });
  }

  degreeRadioBtns.forEach(radio => {
    radio.addEventListener('change', (e) => {
      updateVarianceChart(e.target.value);
    });
  });

  updateVarianceChart('1');
}

// 3. Tradeoff Error Curve Chart (Slide 67 replication)
function initTradeoffCurveChart() {
  const ctx = document.getElementById('tradeoffCanvas');
  if (!ctx || !appData || !appData.slide_errors) return;

  const degrees = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const einValues = degrees.map(d => appData.slide_errors[d].ein);
  const eoutValues = degrees.map(d => appData.slide_errors[d].eout);

  currentChart3 = new Chart(ctx, {
    type: 'line',
    data: {
      labels: degrees.map(d => `Bậc ${d}`),
      datasets: [
        {
          label: 'E_in (In-sample Error trên Train)',
          data: einValues,
          borderColor: '#2563eb',
          backgroundColor: '#2563eb',
          borderWidth: 2.5,
          tension: 0.2,
          pointRadius: 5
        },
        {
          label: 'Ê_out (Out-of-sample Error trên Test)',
          data: eoutValues,
          borderColor: '#ef4444',
          backgroundColor: '#ef4444',
          borderWidth: 2.5,
          tension: 0.2,
          pointRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { font: { family: 'Be Vietnam Pro' } } },
        tooltip: {
          callbacks: {
            afterBody: (context) => {
              const deg = context[0].dataIndex + 1;
              if (deg <= 2) return '\nĐánh giá: Underfitting (Lỗi kiểm tra còn cao do mô hình quá đơn giản)';
              if (deg === 3) return '\nĐánh giá: Optimal / Okayfit (Điểm cân bằng lý tưởng nhất, E_out đạt cực tiểu)';
              return '\nĐánh giá: Overfitting (E_in giảm sâu về 0 nhưng E_out bật tăng mạnh do Variance cao)';
            }
          }
        }
      },
      scales: {
        y: {
          title: { display: true, text: 'Mean Squared Error (MSE)' },
          min: 0,
          max: 0.0026
        },
        x: {
          title: { display: true, text: 'Độ phức tạp mô hình (Polynomial Degree 1 - 9)' }
        }
      }
    }
  });
}

// 4. Three.js 3D Visualizer: Error Surface (Complexity x Data Size N vs Expected Error)
function init3DVisualizer() {
  const container = document.getElementById('threeContainer');
  if (!container || typeof THREE === 'undefined') return;

  const width = container.clientWidth;
  const height = container.clientHeight || 360;

  threeScene = new THREE.Scene();
  threeScene.background = new THREE.Color(0x0f172a);

  threeCamera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  threeCamera.position.set(25, 20, 25);
  threeCamera.lookAt(0, 0, 0);

  threeRenderer = new THREE.WebGLRenderer({ antialias: true });
  threeRenderer.setSize(width, height);
  container.appendChild(threeRenderer.domElement);

  // Add grid & axes
  const gridHelper = new THREE.GridHelper(20, 20, 0x38bdf8, 0x1e293b);
  gridHelper.position.y = -5;
  threeScene.add(gridHelper);

  // Light
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  threeScene.add(ambientLight);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(15, 30, 20);
  threeScene.add(dirLight);

  // Create Error Surface Mesh: Z = Bias^2(Complexity) + Var(Complexity, N) + Noise
  // Complexity u in [1, 9], N v in [10, 1000]
  const size = 30;
  const geometry = new THREE.PlaneGeometry(16, 16, size, size);
  geometry.rotateX(-Math.PI / 2);

  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); // Represents Complexity (-8 to 8)
    const z = pos.getZ(i); // Represents Sample size N (-8 to 8)

    // Normalized comp [0, 1], normalized N [0, 1]
    const comp = (x + 8) / 16;
    const nRatio = (z + 8) / 16;

    // Bias decreases with complexity
    const biasSq = Math.pow(1 - comp, 2) * 6;

    // Variance increases with complexity, but decreases significantly with N
    const variance = (Math.pow(comp, 2) * 8) / (0.2 + nRatio * 1.8);

    // Total Error
    const y = biasSq + variance - 4;
    pos.setY(i, y);
  }
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    wireframe: true,
    roughness: 0.3,
    metalness: 0.1
  });

  threeMesh = new THREE.Mesh(geometry, material);
  threeScene.add(threeMesh);

  // Add optimal point marker
  const sphereGeo = new THREE.SphereGeometry(0.5, 16, 16);
  const sphereMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
  const optSphere = new THREE.Mesh(sphereGeo, sphereMat);
  optSphere.position.set(-1, -1.8, 4);
  threeScene.add(optSphere);

  // Simple auto-rotation
  let angle = 0;
  function animate() {
    requestAnimationFrame(animate);
    angle += 0.005;
    threeCamera.position.x = 26 * Math.cos(angle);
    threeCamera.position.z = 26 * Math.sin(angle);
    threeCamera.lookAt(0, 0, 0);
    threeRenderer.render(threeScene, threeCamera);
  }
  animate();

  window.addEventListener('resize', onWindowResizeThree);
}

function onWindowResizeThree() {
  const container = document.getElementById('threeContainer');
  if (!container || !threeRenderer || !threeCamera) return;
  const width = container.clientWidth;
  const height = container.clientHeight || 360;
  threeCamera.aspect = width / height;
  threeCamera.updateProjectionMatrix();
  threeRenderer.setSize(width, height);
}
