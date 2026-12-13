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

    let fitTimer = null;
    function scheduleFitOverflow() {
      if (fitTimer) clearTimeout(fitTimer);
      fitTimer = setTimeout(fitOverflowSheets, 30);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleFitOverflow);
    }
    const imgs = Array.from(root.querySelectorAll("img"));
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", scheduleFitOverflow, { once: true });
      }
    });
  }

  /**
   * Tự động thu gọn có chọn lọc chiều cao ảnh trong cột bị tràn để ảnh đạt kích thước
   * tối đa mà không gây tràn trang; chỉ dùng zoom làm lưới an toàn cuối cùng.
   */
  function fitOverflowSheets() {
    const sheets = document.querySelectorAll(".a4-sheet");
    const scale =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sheet-scale")) || 1;
    const MIN_IMG_H_PRIMARY = 180;
    const MIN_IMG_H_FALLBACK = 150;

    function isResizableImg(img) {
      if (img.dataset.fixedHeight === "true") return false;
      if (getComputedStyle(img).objectFit === "cover") return false;
      return true;
    }

    function getTopLevelGrid(body) {
      const GRID_SEL =
        ".grid-2, .grid-60-40, .grid-40-60, .grid-55-45, .grid-45-55, .grid-35-65, .grid-65-35, .grid-3";
      if (body.children.length === 1) {
        const only = body.children[0];
        if (only.matches(GRID_SEL)) {
          if (only.querySelector(":scope > .span-full")) return null;
          return only;
        }
        if (only.children.length === 1 && only.children[0].matches(GRID_SEL)) {
          const innerGrid = only.children[0];
          if (innerGrid.querySelector(":scope > .span-full")) return null;
          return innerGrid;
        }
      }
      return null;
    }

    function getColumnOverflow(col, bodyBottom) {
      let maxBottom = col.getBoundingClientRect().top;
      const nodes = col.querySelectorAll(
        "h3, h4, p, li, td, th, img, svg, figcaption, .formula-box, .callout-title"
      );
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.height > 0 && r.bottom > maxBottom) {
          maxBottom = r.bottom;
        }
      }
      return (maxBottom - bodyBottom) / scale;
    }

    function countImageRows(imgs) {
      const tops = [];
      imgs.forEach((img) => {
        const top = img.getBoundingClientRect().top / scale;
        if (!tops.some((t) => Math.abs(t - top) < 22)) {
          tops.push(top);
        }
      });
      return Math.max(1, tops.length);
    }

    function shrinkGroup(body, imgs, overflowPx, minH) {
      const active = imgs
        .map((img) => ({
          img,
          curH: img.getBoundingClientRect().height / scale,
          prevMaxH: img.style.maxHeight,
          prevAuto: img.dataset.autoMaxH
        }))
        .filter((item) => item.curH > minH + 1);
      if (active.length === 0) return false;
      const prevScrollH = body.scrollHeight;
      const rows = countImageRows(active.map((a) => a.img));
      const step = Math.max(2, Math.ceil(overflowPx / rows) + 1);
      let changed = false;
      active.forEach(({ img, curH }) => {
        const nextH = Math.max(minH, Math.floor(curH - step));
        if (nextH < curH - 0.5) {
          img.style.maxHeight = nextH + "px";
          img.dataset.autoMaxH = "1";
          changed = true;
        }
      });
      if (!changed) return false;
      if (body.scrollHeight >= prevScrollH) {
        active.forEach(({ img, prevMaxH, prevAuto }) => {
          img.style.maxHeight = prevMaxH;
          if (prevAuto) img.dataset.autoMaxH = prevAuto;
          else delete img.dataset.autoMaxH;
        });
        return false;
      }
      return true;
    }

    sheets.forEach((sheet) => {
      const body = sheet.querySelector(".sheet-body");
      if (!body) return;

      body.style.zoom = "";
      delete sheet.dataset.fitZoom;

      const allFigsImgs = Array.from(body.querySelectorAll(".slide-fig img"));
      allFigsImgs.forEach((img) => {
        if (img.dataset.autoMaxH === "1") {
          img.style.maxHeight = "";
          delete img.dataset.autoMaxH;
        }
      });

      const resizableImgs = allFigsImgs.filter(isResizableImg);
      if (resizableImgs.length > 0 && body.scrollHeight > body.clientHeight + 1) {
        const topGrid = getTopLevelGrid(body);
        const passes = [MIN_IMG_H_PRIMARY, MIN_IMG_H_FALLBACK];

        for (let pIdx = 0; pIdx < passes.length; pIdx++) {
          const minH = passes[pIdx];
          for (let iter = 0; iter < 12; iter++) {
            const totalOverflow = body.scrollHeight - body.clientHeight;
            if (totalOverflow <= 1) break;

            let anyChanged = false;
            if (topGrid) {
              const bodyBottom = body.getBoundingClientRect().bottom;
              const cols = Array.from(topGrid.children);
              cols.forEach((col) => {
                const colOverflow = getColumnOverflow(col, bodyBottom);
                if (colOverflow > 1) {
                  const colImgs = Array.from(col.querySelectorAll(".slide-fig img")).filter(
                    isResizableImg
                  );
                  if (shrinkGroup(body, colImgs, colOverflow, minH)) {
                    anyChanged = true;
                  }
                }
              });
            }

            if (!anyChanged) {
              anyChanged = shrinkGroup(body, resizableImgs, totalOverflow, minH);
            }
            if (!anyChanged) break;
          }
          if (body.scrollHeight <= body.clientHeight + 1) break;
        }
      }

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
