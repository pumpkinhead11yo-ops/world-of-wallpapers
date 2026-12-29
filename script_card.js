async function init() {
showLoading();

if (typeof loadMobileWallpapers === 'function') {
    await loadMobileWallpapers();
}

wallpapers.forEach(wp => {
    if (!wp.type) wp.type = 'static';
});

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get('id'), 10);
const wallpaper = wallpapers.find(w => w.id === id);
const viewer = document.getElementById('wallpaperViewer');

if (!viewer) { hideLoading(); return; }

if (wallpaper) {
    if (typeof isPremium === 'function' && isPremium(wallpaper.id) && !isUnlocked(wallpaper.id)) {
        viewer.innerHTML = `
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;gap:20px;text-align:center;color:white;padding:40px">
                <div style="font-size:60px">🔒</div>
                <h2 style="font-size:24px">Премиум обои</h2>
                <p>Эти обои доступны за <b style="color:#FFD700">${getPremiumPrice(wallpaper.id)} кубиков</b></p>
                <p style="color:#888;font-size:13px">Зарабатывайте кубики в викторине!</p>
                <button onclick="openQuizModal()" style="padding:12px 28px;background:var(--accent);border:none;border-radius:30px;color:white;font-size:15px;cursor:pointer;font-family:Roboto,sans-serif">Открыть викторину</button>
            </div>`;
    } else {
        renderWallpaper(wallpaper);
        renderSimilar(wallpaper);
        document.title = `${wallpaper.title} - World of Wallpaper`;
    }
} else {
    viewer.innerHTML = '<p class="wallpaper-description">Обои не найдены. <a href="index.html">Вернуться на главную</a></p>';
}

setupEventListeners();
updateFavoritesCount();
updateCubesDisplay();
checkUserLogin();
hideLoading();

}

function showLoading() {
const loadingScreen = document.getElementById('loadingScreen');
const progressBar = document.getElementById('progressBar');
loadingScreen.classList.remove('hidden');
let progress = 0;
const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) { progress = 100; clearInterval(interval); }
    progressBar.style.width = progress + '%';
}, 100);
}

function hideLoading() {
setTimeout(() => {
    document.getElementById('loadingScreen').classList.add('hidden');
}, 800);
}

function renderWallpaper(wp) {
const viewer = document.getElementById('wallpaperViewer');
const isFavorited = state.favorites.includes(wp.id);
const isLive = wp.type === 'live';
const isPhone = wp.type === 'phone';

let mediaContent = '';
if (isLive && wp.videoSrc) {
    mediaContent = `<video id="wallpaperVideo" controls loop><source src="${wp.videoSrc}" type="video/mp4"></video>`;
} else {
    mediaContent = `<img src="${wp.src}" alt="${wp.title}" crossorigin="anonymous">`;
}

const downloadSrc = isLive && wp.videoSrc ? wp.videoSrc : wp.src;
const urlExt = downloadSrc.split('?')[0].split('.').pop().toLowerCase();
const imageExts = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
const downloadFilename = isLive ? `${wp.title}.mp4` : `${wp.title}.${imageExts.includes(urlExt) ? urlExt : 'jpg'}`;

viewer.innerHTML = `
    <div class="wallpaper-preview">${mediaContent}</div>
    <div class="wallpaper-info">
        <h1 class="wallpaper-title">${wp.title}</h1>
        <div class="wallpaper-tags">
            ${wp.tags.map(tag => `<span class="wallpaper-tag">${tag}</span>`).join('')}
            ${isLive ? '<span class="wallpaper-tag">живые</span>' : isPhone ? '<span class="wallpaper-tag">телефон</span>' : '<span class="wallpaper-tag">статичные</span>'}
        </div>
        <p class="wallpaper-description">
            ${isLive ? 'Живые обои (видео) для рабочего стола.' : isPhone ? 'Вертикальные обои для телефона.' : 'Красивые обои для рабочего стола.'}
            ${isPhone ? 'Формат под экран смартфона.' : 'Разрешение: 4K Ultra HD.'} Теги: ${wp.tags.join(', ')}.
        </p>
        <div class="wallpaper-actions">
            <button type="button" class="download-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                ${isLive ? 'Скачать видео' : 'Скачать обои'}
            </button>
            <button type="button" class="favorite-btn ${isFavorited ? 'active' : ''}" id="favoriteBtn">
                ${isFavorited ? '★ В избранном' : '☆ Добавить в избранное'}
            </button>
        </div>
    </div>
`;

viewer.querySelector('.download-btn')?.addEventListener('click', () => downloadWallpaper(downloadSrc, downloadFilename));
document.getElementById('favoriteBtn')?.addEventListener('click', () => toggleFavorite(wp.id));
}

function renderSimilar(wp) {
const grid = document.getElementById('similarGrid');
if (!grid) return;
const similar = wallpapers.filter(w => w.id !== wp.id && w.tags.some(t => wp.tags.includes(t))).slice(0, 4);
grid.innerHTML = similar.map(w => `
    <div class="wallpaper-card" onclick="window.location.href='card.html?id=${w.id}'">
        <img src="${w.src}" alt="${w.title}" loading="lazy"
            onload="this.closest('.wallpaper-card').classList.add('img-loaded')"
            onerror="this.src='UI/Лого.svg';this.closest('.wallpaper-card').classList.add('img-loaded')">
        <div class="card-overlay"><div class="card-title">${w.title}</div></div>
    </div>
`).join('');
markWallpaperCardImagesLoaded(grid);
}

function markWallpaperCardImagesLoaded(container) {
if (!container) return;
container.querySelectorAll('.wallpaper-card img').forEach(img => {
    const card = img.closest('.wallpaper-card');
    if (!card) return;
    const markLoaded = () => card.classList.add('img-loaded');
    if (img.complete) { markLoaded(); return; }
    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', () => { img.src = 'UI/Лого.svg'; markLoaded(); }, { once: true });
});
}

function sanitizeFilename(name) {
return name.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim() || 'wallpaper';
}

function triggerBlobDownload(blob, filename) {
const url = URL.createObjectURL(blob);
const link = document.createElement('a');
link.href = url; link.download = sanitizeFilename(filename);
document.body.appendChild(link); link.click(); link.remove();
setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadWallpaper(src, filename) {
const safeName = sanitizeFilename(filename);
const btn = document.querySelector('.download-btn');
const label = btn ? btn.innerHTML : '';
if (btn) { btn.disabled = true; btn.textContent = 'Загрузка...'; }
try {
    try {
        const response = await fetch(src, { mode: 'cors' });
        if (!response.ok) throw new Error();
        triggerBlobDownload(await response.blob(), safeName);
        return;
    } catch {
        const img = document.querySelector('.wallpaper-preview img');
        if (img && img.complete && img.naturalWidth) {
            const ext = safeName.split('.').pop().toLowerCase();
            const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
            const canvas = document.createElement('canvas');
            canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
            canvas.getContext('2d').drawImage(img, 0, 0);
            const blob = await new Promise((res, rej) => canvas.toBlob(b => b ? res(b) : rej(), mime, 0.92));
            triggerBlobDownload(blob, safeName);
            return;
        }
        throw new Error();
    }
} catch { window.open(src, '_blank', 'noopener,noreferrer'); }
finally { if (btn) { btn.disabled = false; btn.innerHTML = label; } }
}
window.downloadWallpaper = downloadWallpaper;

function toggleFavorite(id) {
const index = state.favorites.indexOf(id);
if (index > -1) state.favorites.splice(index, 1);
else state.favorites.push(id);
localStorage.setItem('wow_favorites', JSON.stringify(state.favorites));
const btn = document.getElementById('favoriteBtn');
if (btn) {
    btn.classList.toggle('active');
    btn.textContent = state.favorites.includes(id) ? '★ В избранном' : '☆ Добавить в избранное';
}
updateFavoritesCount();
}

function updateFavoritesCount() {
const el = document.getElementById('favoritesCount');
if (el) el.textContent = state.favorites.length;
}

function openFavoritesModal() {
const modal = document.getElementById('favoritesModal');
const grid = document.getElementById('favoritesGrid');
grid.innerHTML = '';
const favoriteWallpapers = wallpapers.filter(wp => state.favorites.includes(wp.id));
if (favoriteWallpapers.length === 0) {
    grid.innerHTML = '<p style="color:white;text-align:center;grid-column:1/-1">Нет избранных обоев</p>';
} else {
favoriteWallpapers.forEach(wp => {
grid.innerHTML += `
<div class="wallpaper-card" onclick="window.location.href='card.html?id=${wp.id}'">
    <img src="${wp.src}" alt="${wp.title}" loading="lazy"
        onload="this.closest('.wallpaper-card').classList.add('img-loaded')"
        onerror="this.src='UI/Лого.svg';this.closest('.wallpaper-card').classList.add('img-loaded')">
    <div class="card-overlay"><div class="card-title">${wp.title}</div></div>
</div>`;
});
markWallpaperCardImagesLoaded(grid);
}
modal.classList.add('active');
}

function checkUserLogin() {
const raw = JSON.parse(localStorage.getItem('wow_current_user') || 'null');
const loggedIn = raw && raw.login;
if (loggedIn && !state.user) state.user = raw;
if (!loggedIn) state.user = null;

const userAvatar = document.getElementById('userAvatar');
const loginForm = document.getElementById('loginForm');
const userInfo = document.getElementById('userInfo');
const userName = document.getElementById('userName');

if (state.user) {
    userAvatar?.classList.add('logged-in');
    if (loginForm) loginForm.style.display = 'none';
    if (userInfo) userInfo.style.display = 'block';
    if (userName) userName.textContent = state.user.login;
} else {
    userAvatar?.classList.remove('logged-in');
    if (loginForm) loginForm.style.display = 'flex';
    if (userInfo) userInfo.style.display = 'none';
}
}

function openLoginModal() {
document.getElementById('loginModal')?.classList.add('active');
}

function handleLogin(e) {
e.preventDefault();
const login = document.getElementById('loginInput').value;
state.user = { login };
localStorage.setItem('wow_current_user', JSON.stringify(state.user));
checkUserLogin();
closeModal('loginModal');
document.getElementById('loginForm').reset();
}

function handleLogout() {
state.user = null;
localStorage.removeItem('wow_current_user');
checkUserLogin();
}

function updateCubesDisplay() {
const el = document.getElementById('cubesCount');
if (el) el.textContent = parseInt(localStorage.getItem('wow_cubes') || '0', 10);
}

function openQuizModal() {
document.getElementById('quizModal')?.classList.add('active');
fetchTriviaQuestions().then(() => {
    const pool = getQuizPool();
    quizIndex = Math.floor(Math.random() * pool.length);
    displayRussianQuestion();
});
}

function closeQuizModal() {
document.getElementById('quizModal')?.classList.remove('active');
resetQuiz();
}

function resetQuiz() {
const q = document.getElementById('quizQuestion');
const o = document.getElementById('quizOptions');
const r = document.getElementById('quizResult');
const n = document.getElementById('quizNextBtn');
if (q) q.textContent = '';
if (o) o.innerHTML = '';
if (r) { r.textContent = ''; r.className = 'quiz-result'; }
if (n) n.classList.add('hidden');
}

function displayRussianQuestion() {
const pool = getQuizPool();
const q = pool[quizIndex % pool.length];
const questionEl = document.getElementById('quizQuestion');
const optionsEl = document.getElementById('quizOptions');
if (!questionEl || !optionsEl) return;

questionEl.textContent = q.q;
const shuffled = [...q.a];
for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}
optionsEl.innerHTML = '';
shuffled.forEach(answer => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = answer;
    btn.addEventListener('click', () => selectAnswer(btn, answer, q.c));
    optionsEl.appendChild(btn);
});
}

function selectAnswer(btn, selected, correct) {
const options = document.querySelectorAll('.quiz-option');
options.forEach(opt => opt.disabled = true);
const resultEl = document.getElementById('quizResult');
const nextBtn = document.getElementById('quizNextBtn');

if (selected === correct) {
    btn.classList.add('correct');
    resultEl.textContent = 'Правильно! +5 кубиков';
    resultEl.className = 'quiz-result correct';
    if (typeof addCubes === 'function') addCubes(5);
    updateCubesDisplay();
} else {
    btn.classList.add('wrong');
    options.forEach(opt => { if (opt.textContent === correct) opt.classList.add('correct'); });
    resultEl.textContent = 'Неверно! Попробуйте ещё раз.';
    resultEl.className = 'quiz-result wrong';
}
if (nextBtn) nextBtn.classList.remove('hidden');
}

function doSearch(query) {
if (!query.trim()) return;
window.location.href = `index.html?q=${encodeURIComponent(query.trim())}`;
}

function closeModal(id) {
document.getElementById(id)?.classList.remove('active');
}

function handleFlashlight(e) {
const flashlight = document.getElementById('flashlight');
if (!flashlight) return;
flashlight.style.left = e.clientX + 'px';
flashlight.style.top = e.clientY + 'px';
flashlight.classList.add('active');
clearTimeout(window.flashlightTimeout);
window.flashlightTimeout = setTimeout(() => flashlight.classList.remove('active'), 100);
}

function handleHotkeys(e) {
if (e.key === 'Backspace' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    window.history.back();
}
if (e.code === 'Space') {
    const video = document.querySelector('.wallpaper-preview video');
    if (video) { e.preventDefault(); video.paused ? video.play() : video.pause(); }
}
}

function handleVisibilityChange() {
const video = document.querySelector('.wallpaper-preview video');
if (document.hidden && video) { video.pause(); document.title = '⏸ Пауза - World of Wallpaper'; }
else if (!document.hidden && video) { document.title = 'Просмотр обоев - World of Wallpaper'; }
}

function setupEventListeners() {
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

if (searchInput) {
    searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') doSearch(searchInput.value);
    });
}
if (searchBtn) {
    searchBtn.addEventListener('click', () => doSearch(searchInput?.value || ''));
}

document.getElementById('favoritesBtn')?.addEventListener('click', openFavoritesModal);
document.getElementById('closeFavoritesModal')?.addEventListener('click', () => closeModal('favoritesModal'));
document.getElementById('favoritesModal')?.addEventListener('click', e => {
    if (e.target.id === 'favoritesModal') closeModal('favoritesModal');
});

document.getElementById('userBtn')?.addEventListener('click', () => {
    if (state.user) {
        if (confirm('Вы хотите выйти из аккаунта?')) handleLogout();
    } else {
        window.location.href = 'login.html';
    }
});

document.getElementById('closeLoginModal')?.addEventListener('click', () => closeModal('loginModal'));
document.getElementById('loginModal')?.addEventListener('click', e => {
    if (e.target.id === 'loginModal') closeModal('loginModal');
});
document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);

document.getElementById('closeQuizModal')?.addEventListener('click', closeQuizModal);
document.getElementById('quizModal')?.addEventListener('click', e => {
    if (e.target.id === 'quizModal') closeQuizModal();
});
document.getElementById('quizNextBtn')?.addEventListener('click', () => {
    quizIndex = (quizIndex + 1) % getQuizPool().length;
    resetQuiz();
    displayRussianQuestion();
});

document.getElementById('closeImageModal')?.addEventListener('click', () => closeModal('imageModal'));
document.getElementById('imageModal')?.addEventListener('click', e => {
    if (e.target.id === 'imageModal') closeModal('imageModal');
});

document.getElementById('closePremiumModal')?.addEventListener('click', () => closeModal('premiumModal'));
document.getElementById('premiumModal')?.addEventListener('click', e => {
    if (e.target.id === 'premiumModal') closeModal('premiumModal');
});

document.addEventListener('mousemove', handleFlashlight);
document.addEventListener('keydown', handleHotkeys);
document.addEventListener('visibilitychange', handleVisibilityChange);
}

document.addEventListener('DOMContentLoaded', init);
