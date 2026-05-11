const API_URL = 'http://localhost:5000';
window.API_URL = API_URL;

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const navLogin = document.getElementById('nav-login');
    const navLogout = document.getElementById('nav-logout');

    if (user && navLogin && navLogout) {
        navLogin.style.display = 'none';
        navLogout.style.display = 'inline';
        navLogout.textContent = `Выйти (${user.full_name})`;
    }

    if (navLogout) {
        navLogout.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        });
    }
});