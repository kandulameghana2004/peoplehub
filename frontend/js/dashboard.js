
const API_URL = 'http://localhost:5000/api';

// Load logged-in user information
async function loadDashboard() {
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            method: 'GET',
            credentials: 'include'
        });

        if (!response.ok) {
            window.location.href = 'login.html';
            return;
        }

        const data = await response.json();

        const username = data.user.username;

        document.getElementById('adminName').textContent = username;
        document.getElementById('welcomeName').textContent = username;

        document.querySelector('.profile-avatar').textContent =
            username.charAt(0).toUpperCase();

    } catch (error) {
        console.error('Unable to load user:', error);
        alert('Unable to connect to the server.');
    }

    // Load total employee count
    try {
        const response = await fetch(`${API_URL}/test-db`);

        const data = await response.json();

        if (response.ok) {
            document.getElementById('totalEmployees').textContent =
                data.totalEmployees;
        }

    } catch (error) {
        console.error('Unable to load employee count:', error);
    }
}

// Logout
document.getElementById('logoutBtn').addEventListener('click', async () => {
    try {
        const response = await fetch(`${API_URL}/auth/logout`, {
            method: 'POST',
            credentials: 'include'
        });

        if (response.ok) {
            alert('Logged out successfully!');
            window.location.href = 'login.html';
        } else {
            alert('Unable to logout. Please try again.');
        }

    } catch (error) {
        alert('Unable to connect to the server.');
        console.error(error);
    }
});

loadDashboard();
