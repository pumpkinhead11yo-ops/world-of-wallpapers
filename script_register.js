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

function handleRegister(e) {
e.preventDefault();
const login = document.getElementById('login').value;
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;
const confirmPassword = document.getElementById('confirm-password').value;
const terms = document.getElementById('terms').checked;

if (!login || !email || !password || !confirmPassword) {
    alert('Заполните все поля');
    return;
}

if (password.length < 8) {
    alert('Пароль должен быть не менее 8 символов');
    return;
}

if (!/[A-Z]/.test(password)) {
    alert('Пароль должен содержать хотя бы одну заглавную букву');
    return;
}

if (!/\d/.test(password)) {
    alert('Пароль должен содержать хотя бы одну цифру');
    return;
}

if (password !== confirmPassword) {
    alert('Пароли не совпадают');
    return;
}

if (!terms) {
    alert('Примите условия пользовательского соглашения');
    return;
}

const users = state.users;
if (users.some(u => u.login === login)) {
    alert('Такой логин уже существует');
    return;
}

const newUser = { login, email, password, cubes: 0, createdAt: new Date().toISOString() };
users.push(newUser);
localStorage.setItem('wow_users', JSON.stringify(users));
alert('Регистрация успешна! Теперь войдите в систему.');
window.location.href = 'login.html';
}

function init() {
showLoading();
document.getElementById('registerForm').addEventListener('submit', handleRegister);
setupFlashlight();
hideLoading();
}

document.addEventListener('DOMContentLoaded', init);
