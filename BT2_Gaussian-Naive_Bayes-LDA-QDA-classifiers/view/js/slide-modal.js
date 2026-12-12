/**
 * SLIDE-MODAL.JS - Fullscreen Slide Viewer & Keyboard Navigation
 * Course: CSS229 - Machine Learning Theory & Algorithms (UIT)
 */

window.SlideModal = (function() {
  let activeSlideIndex = 0;
  let currentDataset = [];

  function init() {
    createModalDOM();
    bindEvents();
  }

  function createModalDOM() {
    if (document.getElementById("slide-modal")) return;

    const modalHTML = `
      <div id="slide-modal" class="modal-overlay" aria-hidden="true">
        <div class="modal-content-card">
          <div class="modal-header">
            <div class="modal-title" id="modal-slide-title">Slide Viewer</div>
            <button class="btn-close-modal" id="modal-close-btn" aria-label="Đóng">&times;</button>
          </div>
          <div class="modal-body">
            <img id="modal-slide-img" src="" alt="Slide View">
          </div>
          <div class="modal-footer">
            <div id="modal-slide-counter">Slide 1 / 1</div>
            <div class="modal-nav-btns">
              <button class="btn-modal-nav" id="modal-btn-prev"><i class="fa-solid fa-chevron-left"></i> Slide Trước</button>
              <button class="btn-modal-nav" id="modal-btn-next">Slide Kế Tiếp <i class="fa-solid fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHTML);
  }

  function bindEvents() {
    const modal = document.getElementById("slide-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const prevBtn = document.getElementById("modal-btn-prev");
    const nextBtn = document.getElementById("modal-btn-next");

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", prevSlide);
    nextBtn.addEventListener("click", nextSlide);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("active")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    });
  }

  function open(slideNum, dataset) {
    currentDataset = dataset || window.currentSlides || [];
    const idx = currentDataset.findIndex(s => s.slide_number === slideNum);
    activeSlideIndex = idx >= 0 ? idx : 0;
    renderCurrentSlide();
    document.getElementById("slide-modal").classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function close() {
    document.getElementById("slide-modal").classList.remove("active");
    document.body.style.overflow = "";
  }

  function renderCurrentSlide() {
    if (!currentDataset.length) return;
    const slide = currentDataset[activeSlideIndex];
    document.getElementById("modal-slide-img").src = slide.slide_image;
    document.getElementById("modal-slide-title").textContent = `Slide ${slide.slide_number}: ${slide.title}`;
    document.getElementById("modal-slide-counter").textContent = `Slide ${activeSlideIndex + 1} / ${currentDataset.length}`;
  }

  function prevSlide() {
    if (activeSlideIndex > 0) {
      activeSlideIndex--;
      renderCurrentSlide();
    }
  }

  function nextSlide() {
    if (activeSlideIndex < currentDataset.length - 1) {
      activeSlideIndex++;
      renderCurrentSlide();
    }
  }

  return { init, open, close };
})();

document.addEventListener("DOMContentLoaded", () => {
  window.SlideModal.init();
});
