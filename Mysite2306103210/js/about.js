// js/about.js - ES5兼容版
document.addEventListener('DOMContentLoaded', function() {
    var aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
        aboutContent.style.opacity = '0';
        aboutContent.style.transform = 'translateY(20px)';
        aboutContent.style.transition = 'all 0.6s ease';
        setTimeout(function() {
            aboutContent.style.opacity = '1';
            aboutContent.style.transform = 'translateY(0)';
        }, 120);
    }
});