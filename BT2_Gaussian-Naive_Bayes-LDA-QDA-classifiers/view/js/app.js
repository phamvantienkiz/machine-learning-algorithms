/**
 * APP.JS - Core Application Engine & Dynamic Slide Renderer
 * Course: CSS229 - Machine Learning Theory & Algorithms (UIT)
 */

document.addEventListener("DOMContentLoaded", () => {
  initReadingProgressBar();
  initLayoutToggle();
  initTopicPage();
});

// Reading Progress Bar
function initReadingProgressBar() {
  const bar = document.getElementById("reading-progress");
  if (!bar) return;

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  }, { passive: true });
}

// Initialize Page Based on Embedded Data
function initTopicPage() {
  const container = document.getElementById("slides-container");
  if (!container) return;

  // Detect dataset
  let dataset = [];
  let topicKey = "";

  if (window.PCA_DATA && window.PAGE_TOPIC === "pca") {
    dataset = window.PCA_DATA;
    topicKey = "pca";
  } else if (window.CLASSIFICATION_DATA && window.PAGE_TOPIC === "classification") {
    dataset = window.CLASSIFICATION_DATA;
    topicKey = "classification";
  } else if (window.DISCRIMINANT_DATA && window.PAGE_TOPIC === "discriminant") {
    dataset = window.DISCRIMINANT_DATA;
    topicKey = "discriminant";
  } else {
    // Default to PCA or whichever is present
    if (window.DISCRIMINANT_DATA) {
      dataset = window.DISCRIMINANT_DATA;
      topicKey = "discriminant";
    } else if (window.PCA_DATA) {
      dataset = window.PCA_DATA;
      topicKey = "pca";
    }
  }

  window.currentSlides = dataset;

  // Render Sidebar
  renderSidebar(dataset);

  // Render All Slide Cards
  renderSlideCards(container, dataset);

  // Setup Live Search and Category Filter
  setupFilters(dataset, container);

  // Initialize ScrollSpy
  setupScrollSpy();

  // Render KaTeX Math
  if (window.renderMath) {
    window.renderMath(container);
  }
}

// Render Sidebar Navigation
function renderSidebar(dataset) {
  const list = document.getElementById("sidebar-slide-list");
  if (!list) return;

  list.innerHTML = dataset.map(slide => `
    <li>
      <a href="#slide-${slide.slide_number}" class="sidebar-slide-item" id="nav-item-${slide.slide_number}" data-category="${slide.category}">
        <span class="sidebar-slide-num">${slide.slide_number}</span>
        <span class="sidebar-slide-title" title="${escapeHtml(slide.title)}">${escapeHtml(slide.title)}</span>
      </a>
    </li>
  `).join("");
}

// Render Slide Cards HTML
function renderSlideCards(container, dataset) {
  if (!dataset || dataset.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:60px 20px; color:#64748b;">
        <i class="fa-solid fa-folder-open" style="font-size:3rem; margin-bottom:12px; color:#cbd5e1;"></i>
        <p>Không tìm thấy slide nào phù hợp với từ khóa.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = dataset.map(slide => {
    // Math Breakdown HTML
    let mathHTML = "";
    if (slide.math_breakdown && slide.math_breakdown.has_math) {
      const mb = slide.math_breakdown;
      const stepsHTML = (mb.steps || []).map(step => {
        const ltx = step.latex || "";
        const isWide = ltx.includes("\\begin{array}") || ltx.includes("\\begin{cases}") || ltx.includes("\\begin{aligned}") || ltx.length > 95;
        return `
        <div class="math-step-item">
          <div class="math-step-top">
            <span class="math-step-badge">Bước ${step.step_num}</span>
            <span class="math-step-title">${escapeHtml(step.title)}</span>
            ${step.method_used ? `<span class="math-step-method-note">${escapeHtml(step.method_used)}</span>` : ""}
          </div>
          ${isWide ? `<div class="math-scroll-hint"><i class="fa-solid fa-arrows-left-right"></i> Cuộn ngang để xem đầy đủ biểu thức</div>` : ""}
          <div class="math-latex-container">
            $$${step.latex}$$
          </div>
          <div class="math-step-desc">
            ${escapeHtml(step.explanation)}
          </div>
        </div>
      `;
      }).join("");

      mathHTML = `
        <div class="math-breakdown-card">
          <div class="math-header-banner">
            <div class="formula-name">
              <i class="fa-solid fa-square-root-variable text-indigo-600"></i>
              ${escapeHtml(mb.formula_name || "Phân Tích Toán Học Step-by-Step")}
            </div>
            ${mb.method ? `<span class="transformation-method-tag">${escapeHtml(mb.method)}</span>` : ""}
          </div>
          <div class="math-steps-list">
            ${stepsHTML}
          </div>
          ${mb.significance ? `
            <div class="math-significance-box">
              <i class="fa-solid fa-circle-check text-blue-600"></i>
              <strong>Ý nghĩa học thuật:</strong> ${escapeHtml(mb.significance)}
            </div>
          ` : ""}
        </div>
      `;
    }

    // Slow Learner Corner HTML
    let intuitionHTML = "";
    if (slide.slow_learner_corner) {
      const sl = slide.slow_learner_corner;
      intuitionHTML = `
        <div class="callout intuition">
          <div class="intuition-header">
            <span>🌱</span>
            <span>Góc Dành Cho Người Học Chậm (Intuition First)</span>
          </div>
          ${sl.analogy ? `
            <div class="intuition-analogy-box">
              <i class="fa-solid fa-quote-left text-emerald-600"></i>
              <strong>Ẩn dụ đời thường:</strong> ${escapeHtml(sl.analogy)}
            </div>
          ` : ""}
          <div class="intuition-plain-text">
            ${escapeHtml(sl.plain_explanation)}
          </div>
          ${sl.faq ? `
            <div class="intuition-faq">
              <i class="fa-solid fa-circle-question text-emerald-700"></i>
              <strong>Câu hỏi thường gặp:</strong> ${escapeHtml(sl.faq)}
            </div>
          ` : ""}
        </div>
      `;
    }

    // Takeaways HTML
    let takeawaysHTML = "";
    if (slide.key_takeaways && slide.key_takeaways.length > 0) {
      takeawaysHTML = `
        <div class="takeaways-card">
          <div class="takeaways-header">
            <i class="fa-solid fa-bullseye text-amber-600"></i>
            Điểm Cốt Lõi Cần Nhớ (Exam Key Points)
          </div>
          <ul class="takeaways-list">
            ${slide.key_takeaways.map(t => `
              <li>
                <i class="fa-solid fa-check"></i>
                <span>${escapeHtml(t)}</span>
              </li>
            `).join("")}
          </ul>
        </div>
      `;
    }

    return `
      <section id="slide-${slide.slide_number}" class="slide-card" data-category="${slide.category}">
        <div class="slide-card-header">
          <div class="slide-card-header-left">
            <span class="slide-index-pill">Slide ${slide.slide_number}</span>
            <span class="slide-category-pill">${escapeHtml(slide.category)}</span>
          </div>
          <button class="btn-zoom-slide" onclick="window.SlideModal.open(${slide.slide_number})">
            <i class="fa-solid fa-maximize"></i> Phóng To Slide Gốc
          </button>
        </div>

        <h3 class="slide-card-title">${escapeHtml(slide.title)}</h3>

        <div class="slide-card-body">
          <!-- Left: Original Slide Image -->
          <div class="slide-image-wrapper">
            <img src="${slide.slide_image}" alt="Slide ${slide.slide_number}" class="slide-img" loading="lazy" onclick="window.SlideModal.open(${slide.slide_number})" style="cursor:pointer;" title="Nhấn để phóng to toàn màn hình">
            <div class="slide-image-actions">
              <span><i class="fa-solid fa-file-powerpoint text-amber-400"></i> Nguyên bản Slide ${slide.slide_number}</span>
              <button class="btn-zoom-slide" onclick="window.SlideModal.open(${slide.slide_number})">
                <i class="fa-solid fa-expand"></i> Chi tiết
              </button>
            </div>
          </div>

          <!-- Right: Detailed Pedagogical Explanation -->
          <div class="slide-details-container">
            <!-- 1. Teacher Speech -->
            <div class="lecturer-voice-card">
              <div class="lecturer-header">
                <div class="lecturer-avatar">
                  <i class="fa-solid fa-chalkboard-user"></i>
                </div>
                <span class="lecturer-tag">Lời Giảng Viên (Giảng Bài Cho Học Viên)</span>
              </div>
              <p class="lecturer-speech">${escapeHtml(slide.lecturer_voice)}</p>
            </div>

            <!-- 2. Step by Step Math -->
            ${mathHTML}

            <!-- 3. Slow Learner Corner -->
            ${intuitionHTML}

            <!-- 4. Key Takeaways -->
            ${takeawaysHTML}
          </div>
        </div>
      </section>
    `;
  }).join("");
}

// Setup Filters & Search
function setupFilters(dataset, container) {
  const searchInput = document.getElementById("sidebar-search");
  const filterChips = document.querySelectorAll(".filter-chip");

  let activeCategory = "all";
  let searchQuery = "";

  function applyFilters() {
    const q = searchQuery.toLowerCase().trim();
    const filtered = dataset.filter(slide => {
      const matchesCat = (activeCategory === "all") || (slide.category === activeCategory);
      const matchesSearch = !q ||
        slide.title.toLowerCase().includes(q) ||
        slide.lecturer_voice.toLowerCase().includes(q) ||
        (slide.math_breakdown && slide.math_breakdown.formula_name && slide.math_breakdown.formula_name.toLowerCase().includes(q)) ||
        (slide.math_breakdown && slide.math_breakdown.method && slide.math_breakdown.method.toLowerCase().includes(q)) ||
        (slide.slow_learner_corner && slide.slow_learner_corner.plain_explanation.toLowerCase().includes(q));

      return matchesCat && matchesSearch;
    });

    renderSlideCards(container, filtered);
    if (window.renderMath) {
      window.renderMath(container);
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      filterChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeCategory = chip.dataset.category;
      applyFilters();
    });
  });
}

// Setup ScrollSpy with IntersectionObserver
function setupScrollSpy() {
  const sections = document.querySelectorAll(".slide-card");
  const navItems = document.querySelectorAll(".sidebar-slide-item");

  if (!sections.length || !navItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const num = id.replace("slide-", "");

        navItems.forEach(item => item.classList.remove("active"));
        const activeItem = document.getElementById(`nav-item-${num}`);
        if (activeItem) {
          activeItem.classList.add("active");
          // Keep sidebar in view
          activeItem.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }
    });
  }, {
    rootMargin: "-20% 0px -70% 0px"
  });

  sections.forEach(sec => observer.observe(sec));
}

// Utility HTML Escaping
function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Layout Mode Toggle Engine (Chế độ đọc: 2 Cột vs 1 Cột toàn chiều rộng)
function initLayoutToggle() {
  const btn = document.getElementById("layout-toggle-btn");
  const wrapper = document.querySelector(".layout-wrapper");
  if (!btn || !wrapper) return;

  const savedMode = localStorage.getItem("bt2_layout_mode") || "auto";
  if (savedMode === "single") {
    wrapper.classList.add("single-column-layout");
    updateLayoutBtn(true);
  } else {
    updateLayoutBtn(false);
  }

  btn.addEventListener("click", () => {
    const isSingle = wrapper.classList.toggle("single-column-layout");
    localStorage.setItem("bt2_layout_mode", isSingle ? "single" : "split");
    updateLayoutBtn(isSingle);
  });

  function updateLayoutBtn(isSingle) {
    const icon = btn.querySelector("i");
    if (isSingle) {
      if (icon) icon.className = "fa-solid fa-file-lines";
      btn.title = "Đang xem 1 Cột toàn chiều rộng. Nhấn để chuyển sang 2 Cột song song";
      btn.setAttribute("aria-label", "Switch to 2-column layout");
    } else {
      if (icon) icon.className = "fa-solid fa-table-columns";
      btn.title = "Đang xem 2 Cột song song. Nhấn để chuyển sang 1 Cột toàn chiều rộng";
      btn.setAttribute("aria-label", "Switch to 1-column layout");
    }
  }
}
