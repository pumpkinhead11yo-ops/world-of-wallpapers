function showLoading() {
const loadingScreen = document.getElementById('loadingScreen');
const progressBar = document.getElementById('progressBar');
loadingScreen.classList.remove('hidden');

let progress = 0;
const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
    }
    progressBar.style.width = progress + '%';
}, 100);
}

function hideLoading() {
setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    loadingScreen.classList.add('hidden');
}, 800);
}

function setupFlashlight() {
const flashlight = document.getElementById('flashlight');
document.addEventListener('mousemove', (e) => {
    flashlight.style.left = e.clientX + 'px';
    flashlight.style.top = e.clientY + 'px';
    flashlight.classList.add('active');
});
document.addEventListener('mouseleave', () => {
    flashlight.classList.remove('active');
});
}

function init() {
showLoading();
setupFlashlight();
hideLoading();
}

document.addEventListener('DOMContentLoaded', init);
