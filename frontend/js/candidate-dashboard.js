
const API_URL = 'http://localhost:5000/api/auth';

document.addEventListener('DOMContentLoaded', async () => {

    try {
        const response = await fetch(`${API_URL}/me`, {
            method: 'GET',
            credentials: 'include'
        });

        if (!response.ok) {
            window.location.href = 'login.html';
            return;
        }

        const data = await response.json();
        const user = data.user;

        // Only candidates can access this dashboard
        if (user.role !== 'candidate') {
            window.location.href = 'dashboard.html';
            return;
        }

        document.getElementById('candidateName').textContent =
            user.username;

        document.getElementById('headerUsername').textContent =
            user.username;

        document.getElementById('profileName').textContent =
            user.username;

        document.getElementById('username').textContent =
            user.username;

        document.getElementById('email').textContent =
            user.email;

        document.getElementById('candidateAvatar').textContent =
            user.username.charAt(0).toUpperCase();

    } catch (error) {
        console.error('Dashboard error:', error);
        alert('Unable to load candidate dashboard.');
    }

});

// LOGOUT
document.getElementById('logoutBtn').addEventListener('click', async () => {

    try {
        await fetch(`${API_URL}/logout`, {
            method: 'POST',
            credentials: 'include'
        });

        window.location.href = 'login.html';

    } catch (error) {
        alert('Unable to logout. Please try again.');
    }

});
