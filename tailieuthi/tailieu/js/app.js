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
        const frame = document.createElement("div");
        frame.className = "a4-sheet-frame";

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
        frame.appendChild(section);
        fragment.appendChild(frame);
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

    fitOverflowSheets();
    updateSheetScale();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitOverflowSheets);
    }
    const imgs = Array.from(root.querySelectorAll("img"));
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", fitOverflowSheets, { once: true });
      }
    });
  }

  /**
   * Tự động thu phóng nhẹ phần .sheet-body nếu nội dung vượt chiều cao khung A4
   * để đảm bảo 100% tờ không bị cắt chữ khi hiển thị hoặc xuất PDF.
   */
  function fitOverflowSheets() {
    const sheets = document.querySelectorAll(".a4-sheet");
    sheets.forEach((sheet) => {
      const body = sheet.querySelector(".sheet-body");
      if (!body) return;
      body.style.zoom = "";
      let available = body.clientHeight;
      let needed = body.scrollHeight;
      if (available > 0 && needed > available + 1) {
        let ratio = Math.max(0.72, Math.floor((available / needed) * 1000) / 1000);
        body.style.zoom = String(ratio);
        for (let attempt = 0; attempt < 3; attempt++) {
          available = body.clientHeight;
          needed = body.scrollHeight;
          if (needed <= available + 1 || ratio <= 0.72) break;
          ratio = Math.max(
            0.72,
            Math.floor((ratio * (available / needed) - 0.005) * 1000) / 1000
          );
          body.style.zoom = String(ratio);
        }
        sheet.dataset.fitZoom = String(ratio);
      } else {
        delete sheet.dataset.fitZoom;
      }
    });
  }

  window.fitOverflowSheets = fitOverflowSheets;

  /**
   * Co giãn tỷ lệ hiển thị của tờ A4 Landscape (1123px × 794px @ 96 CSS px/in)
   * vừa khít chiều ngang viewport mà vẫn giữ nguyên bố cục in.
   */
  function updateSheetScale() {
    const BASE_WIDTH = 1123;
    const horizontalPadding = 32;
    const available = Math.max(320, window.innerWidth - horizontalPadding);
    const scale = Math.min(1, available / BASE_WIDTH);
    document.documentElement.style.setProperty("--sheet-scale", scale.toFixed(4));
  }

  window.addEventListener("resize", updateSheetScale);
  window.addEventListener("beforeprint", function () {
    document.documentElement.style.setProperty("--sheet-scale", "1");
    fitOverflowSheets();
  });
  window.addEventListener("afterprint", updateSheetScale);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAllSheets);
  } else {
    renderAllSheets();
  }
})();
