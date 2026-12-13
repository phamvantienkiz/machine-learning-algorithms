"""Xuất tài liệu ôn thi index.html ra PDF chuẩn A4 Landscape (297mm × 210mm).

Sử dụng Playwright trong môi trường ảo .venv (Python 3.12) kết nối trực tiếp
với Microsoft Edge hoặc Google Chrome có sẵn trên máy.
"""

from __future__ import annotations

import os
import sys
from pathlib import Path
from playwright.sync_api import TimeoutError as PlaywrightTimeoutError
from playwright.sync_api import sync_playwright

BASE_DIR = Path(__file__).resolve().parent
INDEX_PATH = BASE_DIR / "index.html"
OUTPUT_PDF = BASE_DIR / "TaiLieuOnThi_A4_Landscape.pdf"


def find_browser_executable() -> str:
    """Tìm đường dẫn trình duyệt Microsoft Edge hoặc Google Chrome trên Windows."""
    candidates = [
        os.environ.get("CHROME_PATH"),
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    ]
    for candidate in candidates:
        if candidate and Path(candidate).exists():
            return candidate
    raise FileNotFoundError(
        "Không tìm thấy Microsoft Edge hoặc Google Chrome. "
        "Hãy đặt biến môi trường CHROME_PATH trỏ tới file thực thi trình duyệt."
    )


def main() -> None:
    if not INDEX_PATH.exists():
        raise FileNotFoundError(f"Không tìm thấy file nguồn: {INDEX_PATH}")

    executable_path = find_browser_executable()
    print(f"[PDF Export] Trình duyệt: {executable_path}")
    print(f"[PDF Export] Nguồn HTML : {INDEX_PATH}")

    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=executable_path,
            headless=True,
            args=["--allow-file-access-from-files"],
        )
        try:
            context = browser.new_context(
                viewport={"width": 1123, "height": 794},
                device_scale_factor=2,
            )
            page = context.new_page()

            page.goto(INDEX_PATH.as_uri(), wait_until="networkidle", timeout=60000)

            # Chờ KaTeX kết xuất công thức (fallback sau 8 giây nếu chạy offline)
            try:
                page.wait_for_selector(".katex", state="attached", timeout=8000)
            except PlaywrightTimeoutError:
                print(
                    "[Cảnh báo] Không phát hiện phần tử .katex (kiểm tra kết nối CDN).",
                    file=sys.stderr,
                )

            # Chờ toàn bộ font chữ, ảnh nạp xong rồi chạy fitOverflowSheets()
            page.evaluate(
                """async () => {
                    if (document.fonts && document.fonts.ready) {
                        await document.fonts.ready;
                    }
                    const imgs = Array.from(document.querySelectorAll("img"));
                    await Promise.all(
                        imgs.map((img) => {
                            if (img.complete) return Promise.resolve();
                            return new Promise((resolve) => {
                                img.addEventListener("load", resolve, { once: true });
                                img.addEventListener("error", resolve, { once: true });
                            });
                        })
                    );
                    if (typeof window.fitOverflowSheets === "function") {
                        window.fitOverflowSheets();
                    }
                }"""
            )

            # Kiểm tra tràn nội dung (overflow audit) trên toàn bộ tờ .a4-sheet và .sheet-body
            audit = page.evaluate(
                """() => {
                    const sheets = Array.from(document.querySelectorAll(".a4-sheet"));
                    const brokenImgs = Array.from(document.querySelectorAll("img"))
                        .filter((img) => !img.complete || img.naturalWidth === 0)
                        .map((img) => img.getAttribute("src"));

                    const overflows = [];
                    const fitted = [];
                    for (const s of sheets) {
                        const sheetDiff = s.scrollHeight - s.clientHeight;
                        const body = s.querySelector(".sheet-body");
                        const bodyDiff = body ? body.scrollHeight - body.clientHeight : 0;
                        if (sheetDiff > 2 || bodyDiff > 2) {
                            overflows.push({
                                id: s.id,
                                scrollHeight: s.scrollHeight,
                                clientHeight: s.clientHeight,
                                overflowPx: Math.max(sheetDiff, bodyDiff)
                            });
                        }
                        if (s.dataset.fitZoom) {
                            fitted.push({
                                id: s.id,
                                zoom: Number(s.dataset.fitZoom)
                            });
                        }
                    }

                    const katexErrors = Array.from(document.querySelectorAll(".katex-error")).map(
                        (el) => {
                            const sheet = el.closest(".a4-sheet");
                            return {
                                id: sheet ? sheet.id : "unknown",
                                text: el.textContent.trim(),
                                title: el.getAttribute("title") || ""
                            };
                        }
                    );

                    return {
                        totalSheets: sheets.length,
                        katexCount: document.querySelectorAll(".katex").length,
                        katexErrors,
                        brokenImgs,
                        overflows,
                        fitted
                    };
                }"""
            )

            print(
                f"[Kiểm tra] Tổng số tờ A4: {audit['totalSheets']} | "
                f"Công thức KaTeX đã render: {audit['katexCount']} | "
                f"Lỗi KaTeX: {len(audit['katexErrors'])}"
            )
            if audit["katexErrors"]:
                print(
                    f"[Cảnh báo] Phát hiện {len(audit['katexErrors'])} lỗi render KaTeX:",
                    file=sys.stderr,
                )
                for ke in audit["katexErrors"]:
                    print(
                        f"  - {ke['id']}: {ke['text']} ({ke['title']})",
                        file=sys.stderr,
                    )
            if audit["brokenImgs"]:
                print(
                    f"[Cảnh báo] Có {len(audit['brokenImgs'])} ảnh lỗi: {audit['brokenImgs']}",
                    file=sys.stderr,
                )
            if audit["fitted"]:
                print(
                    f"[Auto-Fit] Đã thu phóng nhẹ {len(audit['fitted'])} tờ để vừa khít khung A4:"
                )
                for item in audit["fitted"]:
                    print(f"  - {item['id']}: zoom={item['zoom']}")
            if audit["overflows"]:
                print(
                    f"[Cảnh báo] Phát hiện {len(audit['overflows'])} tờ vẫn bị tràn chiều cao:",
                    file=sys.stderr,
                )
                for o in audit["overflows"]:
                    print(
                        f"  - {o['id']}: scrollHeight={o['scrollHeight']}px / "
                        f"clientHeight={o['clientHeight']}px (+{o['overflowPx']}px)",
                        file=sys.stderr,
                    )
            else:
                print("[Kiểm tra] 0 tờ bị tràn chiều cao (100% vừa khít 1123×794px)!")

            page.pdf(
                path=str(OUTPUT_PDF),
                width="297mm",
                height="210mm",
                print_background=True,
                prefer_css_page_size=True,
                margin={"top": "0mm", "right": "0mm", "bottom": "0mm", "left": "0mm"},
            )
            print(f"[Thành công] Đã xuất PDF: {OUTPUT_PDF}")
        finally:
            browser.close()


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[Lỗi Export PDF] {exc}", file=sys.stderr)
        sys.exit(1)
