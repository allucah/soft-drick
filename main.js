import initMobileMenu from "./js/mobile-menu.js";
import showHeader from "./js/scroll-header.js"
import initSmoothScroll from "./js/scroll-section.js"
import Animation from "./js/class-animaton.js"
import initAnimations from "./js/init-amination.js";





function init() {
    initAnimations();
    initMobileMenu()
    showHeader()
    const navLinks = document.querySelectorAll('.nav__links');
    initSmoothScroll(navLinks);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}