
const API_URL = 'http://localhost:5000/api/employees';

const employeeTableBody = document.getElementById('employeeTableBody');
const employeeCount = document.getElementById('employeeCount');
const searchInput = document.getElementById('searchEmployee');

let employees = [];

// Display employees in the table
function displayEmployees(employeeList) {

    employeeTableBody.replaceChildren();

    employeeCount.textContent = employees.length;

    if (employeeList.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 7;
        cell.className = 'table-message';
        cell.textContent = 'No employees found.';

        row.appendChild(cell);
        employeeTableBody.appendChild(row);
        return;
    }

    employeeList.forEach(employee => {

        const row = document.createElement('tr');

        const values = [
            employee.employee_code,
            employee.name,
            employee.department,
            employee.role,
            `₹${Number(employee.salary).toLocaleString('en-IN')}`,
            employee.join_date
                ? new Date(employee.join_date).toLocaleDateString('en-IN')
                : '-'
        ];

        values.forEach(value => {
            const cell = document.createElement('td');
            cell.textContent = value ?? '-';
            row.appendChild(cell);
        });

        const actionCell = document.createElement('td');
        const actionDiv = document.createElement('div');
        actionDiv.className = 'table-actions';

        const editButton = document.createElement('button');
        editButton.className = 'edit-button';
        editButton.textContent = 'Edit';

        editButton.addEventListener('click', () => {
            window.location.href =
                `edit-employee.html?id=${encodeURIComponent(employee.id)}`;
        });

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-button';
        deleteButton.textContent = 'Delete';

        deleteButton.addEventListener('click', () => {
            deleteEmployee(employee.id);
        });

        actionDiv.append(editButton, deleteButton);
        actionCell.appendChild(actionDiv);
        row.appendChild(actionCell);

        employeeTableBody.appendChild(row);
    });
}

// Get employees from backend
async function loadEmployees() {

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

        employees = data;
        displayEmployees(employees);

    } catch (error) {
        employeeTableBody.replaceChildren();

        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 7;
        cell.className = 'table-message';
        cell.textContent = error.message;

        row.appendChild(cell);
        employeeTableBody.appendChild(row);

        console.error(error);
    }
}

// Search employees
searchInput.addEventListener('input', () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredEmployees = employees.filter(employee => {

        return (
            String(employee.employee_code || '').toLowerCase().includes(searchValue) ||
            String(employee.name || '').toLowerCase().includes(searchValue) ||
            String(employee.department || '').toLowerCase().includes(searchValue) ||
            String(employee.role || '').toLowerCase().includes(searchValue)
        );
    });

    displayEmployees(filteredEmployees);
});

// Delete employee
async function deleteEmployee(id) {

    const confirmDelete = confirm(
        'Are you sure you want to delete this employee?'
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Unable to delete employee.');
            return;
        }

        alert('Employee deleted successfully!');
        loadEmployees();

    } catch (error) {
        alert('Unable to connect to the server.');
        console.error(error);
    }
}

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

// Load employee records
loadEmployees();
