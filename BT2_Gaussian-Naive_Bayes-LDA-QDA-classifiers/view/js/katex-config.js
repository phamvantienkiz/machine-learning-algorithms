/**
 * KATEX-CONFIG.JS - KaTeX Mathematical Typography Renderer
 * Course: CSS229 - Machine Learning Theory & Algorithms (UIT)
 */

window.renderMath = function(targetElement) {
  const elem = targetElement || document.body;
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(elem, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    } catch (e) {
      console.warn("KaTeX render error caught:", e);
    }
  } else {
    // Retry if KaTeX is still loading from CDN
    setTimeout(() => window.renderMath(targetElement), 150);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.renderMath();
});
