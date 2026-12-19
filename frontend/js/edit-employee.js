
const API_URL = 'http://localhost:5000/api/employees';

const editForm = document.getElementById('editEmployeeForm');
const message = document.getElementById('editFormMessage');

const params = new URLSearchParams(window.location.search);
const employeeId = params.get('id');

// Load existing employee information
async function loadEmployee() {

    if (!employeeId) {
        message.textContent = 'Employee ID is missing.';
        message.className = 'form-message error';
        editForm.querySelector('button[type="submit"]').disabled = true;
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'GET',
            credentials: 'include'
        });

        if (response.status === 401 || response.status === 403) {
            window.location.href = 'login.html';
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Unable to load employees.');
        }

        const employee = data.find(item =>
            String(item.id) === String(employeeId)
        );

        if (!employee) {
            throw new Error('Employee not found.');
        }

        document.getElementById('employee_code').value =
            employee.employee_code || '';

        document.getElementById('name').value =
            employee.name || '';

        document.getElementById('department').value =
            employee.department || '';

        document.getElementById('role').value =
            employee.role || '';

        document.getElementById('salary').value =
            employee.salary ?? '';

        document.getElementById('join_date').value =
            employee.join_date
                ? String(employee.join_date).substring(0, 10)
                : '';

    } catch (error) {
        message.textContent = error.message;
        message.className = 'form-message error';
        console.error(error);
    }
}

// Update employee information
editForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const employee = {
        employee_code: document.getElementById('employee_code').value.trim(),
        name: document.getElementById('name').value.trim(),
        department: document.getElementById('department').value.trim(),
        role: document.getElementById('role').value.trim(),
        salary: Number(document.getElementById('salary').value),
        join_date: document.getElementById('join_date').value
    };

    if (!Number.isFinite(employee.salary) || employee.salary < 0) {
        message.textContent = 'Please enter a valid salary.';
        message.className = 'form-message error';
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(employeeId)}`,
            {
                method: 'PUT',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(employee)
            }
        );

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            throw new Error(data.message || 'Unable to update employee.');
        }

        message.textContent = 'Employee updated successfully!';
        message.className = 'form-message success';

        setTimeout(() => {
            window.location.href = 'employees.html';
        }, 1200);

    } catch (error) {
        message.textContent = error.message;
        message.className = 'form-message error';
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

loadEmployee();
