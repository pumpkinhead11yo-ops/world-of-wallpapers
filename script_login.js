const state = {
favorites: JSON.parse(localStorage.getItem('wow_favorites')) || [],
users: JSON.parse(localStorage.getItem('wow_users')) || [],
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

function handleLogin(e) {
e.preventDefault();
const loginInput = document.getElementById('login').value;
const passwordInput = document.getElementById('password').value;

if (!loginInput || !passwordInput) {
    alert('Заполните все поля');
    return;
}

const users = state.users;
if (users.length === 0) {
    alert('Сначала зарегистрируйтесь! Перейдите на страницу регистрации.');
    return;
}

const user = users.find(u => u.login === loginInput && u.password === passwordInput);

if (user) {
    const userData = { login: user.login, email: user.email };
    state.user = userData;
    localStorage.setItem('wow_current_user', JSON.stringify(state.user));
    window.location.href = 'index.html';
} else {
    alert('Неверный логин или пароль');
}
}

function init() {
showLoading();
document.getElementById('loginForm').addEventListener('submit', handleLogin);
setupFlashlight();
hideLoading();
}

document.addEventListener('DOMContentLoaded', init);
