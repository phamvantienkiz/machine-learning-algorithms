/* ==========================================================================
   APP ENGINE — Render toàn bộ module slide ra trang A4 Landscape liên tục
   ========================================================================== */

window.ML_MODULES = window.ML_MODULES || [];

(function () {
  function renderAllSheets() {
    const root = document.getElementById("document-root");
    if (!root) return;

    // Sắp xếp module theo order tăng dần
    const modules = (window.ML_MODULES || []).slice().sort((a, b) => a.order - b.order);

    let totalSheets = 0;
    modules.forEach((m) => {
      totalSheets += (m.sheets || []).length;
    });

    let pageCounter = 0;
    const fragment = document.createDocumentFragment();

    modules.forEach((mod) => {
      (mod.sheets || []).forEach((sheet, idx) => {
        pageCounter += 1;
        const section = document.createElement("section");
        section.className = "a4-sheet";
        section.id = `${mod.id}-p${idx + 1}`;

        const examBadgeHtml = mod.examRef
          ? `<span class="exam-badge">Đề thi: ${mod.examRef}</span>`
          : "";

        section.innerHTML = `
          <header class="sheet-header">
            <div class="sheet-header-left">
              <span class="module-badge">${mod.code}</span>
              ${examBadgeHtml}
              <h2 class="sheet-title">${sheet.title}</h2>
            </div>
            <div class="sheet-source">${mod.sourceFile}${sheet.slideRange ? ` · ${sheet.slideRange}` : ""}</div>
          </header>
          <div class="sheet-body">
            ${sheet.html}
          </div>
          <footer class="sheet-footer">
            <span>Thuật toán &amp; Lý thuyết Học máy (Cao học UIT) — ${mod.title}</span>
            <span>Tờ A4 #${pageCounter} / ${totalSheets}</span>
          </footer>
        `;
        fragment.appendChild(section);
      });
    });

    root.innerHTML = "";
    root.appendChild(fragment);

    // Kết xuất toàn bộ công thức LaTeX bằng KaTeX
    if (typeof renderMathInElement === "function") {
      renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false,
        strict: false
      });
    } else {
      console.error("[KaTeX] Không tìm thấy renderMathInElement. Kiểm tra kết nối CDN hoặc script KaTeX.");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAllSheets);
  } else {
    renderAllSheets();
  }
})();
