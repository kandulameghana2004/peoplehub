
const API_URL = 'http://localhost:5000/api/employees';

const employeeForm = document.getElementById('employeeForm');
const formMessage = document.getElementById('formMessage');

employeeForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const employee = {
        employee_code: document.getElementById('employee_code').value.trim(),
        name: document.getElementById('name').value.trim(),
        department: document.getElementById('department').value.trim(),
        role: document.getElementById('role').value.trim(),
        salary: Number(document.getElementById('salary').value),
        join_date: document.getElementById('join_date').value
    };

    if (employee.salary < 0 || !Number.isFinite(employee.salary)) {
        formMessage.textContent = 'Please enter a valid salary.';
        formMessage.className = 'form-message error';
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(employee)
        });

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            throw new Error(data.message || 'Unable to add employee.');
        }

        formMessage.textContent = 'Employee added successfully!';
        formMessage.className = 'form-message success';

        employeeForm.reset();

    } catch (error) {
        formMessage.textContent = error.message;
        formMessage.className = 'form-message error';

        console.error(error);
    }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', async () => {

    try {
        const response = await fetch(
            'http://localhost:5000/api/auth/logout',
            {
                method: 'POST',
                credentials: 'include'
            }
        );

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
