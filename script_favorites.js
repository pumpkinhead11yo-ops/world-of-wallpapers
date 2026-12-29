const state = {
favorites: JSON.parse(localStorage.getItem('wow_favorites')) || [],
user: JSON.parse(localStorage.getItem('wow_current_user')) || null
};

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

function renderFavorites() {
const grid = document.getElementById('favoritesGrid');
const empty = document.getElementById('favoritesEmpty');

grid.innerHTML = '';

const favoriteWallpapers = wallpapers.filter(wp => state.favorites.includes(wp.id));

if (favoriteWallpapers.length === 0) {
    empty.style.display = 'flex';
    grid.style.display = 'none';
} else {
empty.style.display = 'none';
grid.style.display = 'grid';
favoriteWallpapers.forEach((wp, index) => {
const card = document.createElement('div');
card.className = 'wallpaper-card';
card.innerHTML = `
    <img src="${wp.src}" alt="${wp.title}" loading="lazy" onerror="this.src='UI/Лого.svg'">
    <div class="card-overlay">
        <div class="card-title">${wp.title}</div>
        <button class="card-action-btn favorited" onclick="removeFavorite(event, ${wp.id})">
            <svg viewBox="0 0 24 24" fill="#7E53FF">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        </button>
    </div>
`;
card.addEventListener('click', () => {
    window.location.href = `card.html?id=${wp.id}`;
});
grid.appendChild(card);
});
}
}

function removeFavorite(event, id) {
event.stopPropagation();
const index = state.favorites.indexOf(id);
if (index > -1) {
    state.favorites.splice(index, 1);
    localStorage.setItem('wow_favorites', JSON.stringify(state.favorites));
    renderFavorites();
}
}

function renderRecommended() {
const grid = document.getElementById('recommendedGrid');
if (!grid) return;

grid.innerHTML = '';
const shuffled = [...wallpapers].sort(() => Math.random() - 0.5).slice(0, 4);
shuffled.forEach(wp => {
    const card = document.createElement('div');
    card.className = 'wallpaper-card';
    card.innerHTML = `
        <img src="${wp.src}" alt="${wp.title}" loading="lazy" onerror="this.src='UI/Лого.svg'">
        <div class="card-overlay">
            <div class="card-title">${wp.title}</div>
        </div>
    `;
    card.addEventListener('click', () => {
        window.location.href = `card.html?id=${wp.id}`;
    });
    grid.appendChild(card);
});
}

function checkUserLogin() {
const userAvatar = document.getElementById('userAvatar');

if (state.user) {
    userAvatar.innerHTML = `<span>${state.user.login.charAt(0).toUpperCase()}</span>`;
    userAvatar.classList.add('logged-in');
}

document.getElementById('userBtn').addEventListener('click', () => {
    if (state.user) {
        state.user = null;
        localStorage.removeItem('wow_current_user');
        window.location.href = 'index.html';
    } else {
        window.location.href = 'login.html';
    }
});
}

function init() {
showLoading();
setupFlashlight();
renderFavorites();
renderRecommended();
checkUserLogin();
hideLoading();
}

document.addEventListener('DOMContentLoaded', init);
