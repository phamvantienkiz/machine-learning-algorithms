/**
 * SCROLLSPY.JS — Reading Progress & Notion/Word Sidebar Active Tracker
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const progressBar = document.getElementById('progress-bar');
    const navLinks = document.querySelectorAll('aside.sidebar .nav-item');
    const sections = Array.from(document.querySelectorAll('section[id], h2[id], h3[id]'));

    // 1. Progress Bar Update
    function updateProgress() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) {
            progressBar.style.width = Math.min(100, Math.max(0, progress)) + '%';
        }
    }

    // 2. ScrollSpy via Scroll Event
    function onScroll() {
        updateProgress();

        const scrollPos = window.scrollY + 120; // Offset for topbar and headings

        let currentSectionId = '';
        for (let i = sections.length - 1; i >= 0; i--) {
            const sec = sections[i];
            const top = sec.offsetTop;
            if (scrollPos >= top) {
                currentSectionId = sec.id;
                break;
            }
        }

        if (currentSectionId) {
            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === '#' + currentSectionId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    onScroll();

    // 3. Smooth scrolling for internal links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const topOffset = target.offsetTop - 80;
                    window.scrollTo({
                        top: topOffset,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
