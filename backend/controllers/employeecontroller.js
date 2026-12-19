
const db = require('../config/database');

// CREATE EMPLOYEE
exports.addEmployee = (req, res) => {
    const { employee_code, name, department, role, salary, join_date } = req.body;

    if (!employee_code || !name || !department || !role || salary === undefined || !join_date) {
        return res.status(400).json({
            message: 'Please fill in all employee fields.'
        });
    }

    if (
        !Number.isFinite(Number(salary)) ||
        Number(salary) < 0
    ) {
        return res.status(400).json({
            message: 'Please enter a valid salary.'
        });
    }

    const sql = `
        INSERT INTO employees
        (employee_code, name, department, role, salary, join_date)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(
        sql,
        [
            employee_code.trim(),
            name.trim(),
            department.trim(),
            role.trim(),
            Number(salary),
            join_date
        ],
        function (error) {
            if (error) {
                if (error.message.includes('UNIQUE')) {
                    return res.status(409).json({
                        message: 'Employee code already exists.'
                    });
                }

                return res.status(500).json({
                    message: 'Unable to add employee.'
                });
            }

            res.status(201).json({
                message: 'Employee added successfully!',
                employeeId: this.lastID
            });
        }
    );
};

// READ ALL EMPLOYEES
exports.getEmployees = (req, res) => {
    const sql = 'SELECT * FROM employees ORDER BY id DESC';

    db.all(sql, [], (error, employees) => {
        if (error) {
            return res.status(500).json({
                message: 'Unable to retrieve employees.'
            });
        }

        res.json(employees);
    });
};

// READ SINGLE EMPLOYEE
exports.getEmployeeById = (req, res) => {
    const sql = 'SELECT * FROM employees WHERE id = ?';

    db.get(sql, [req.params.id], (error, employee) => {
        if (error) {
            return res.status(500).json({
                message: 'Database error.'
            });
        }

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found.'
            });
        }

        res.json(employee);
    });
};

// UPDATE EMPLOYEE
exports.updateEmployee = (req, res) => {
    const { employee_code, name, department, role, salary, join_date } = req.body;

    if (!employee_code || !name || !department || !role || salary === undefined || !join_date) {
        return res.status(400).json({
            message: 'Please fill in all employee fields.'
        });
    }

    if (!Number.isFinite(Number(salary)) || Number(salary) < 0) {
        return res.status(400).json({
            message: 'Please enter a valid salary.'
        });
    }

    const sql = `
        UPDATE employees
        SET employee_code = ?,
            name = ?,
            department = ?,
            role = ?,
            salary = ?,
            join_date = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `;

    db.run(
        sql,
        [
            employee_code.trim(),
            name.trim(),
            department.trim(),
            role.trim(),
            Number(salary),
            join_date,
            req.params.id
        ],
        function (error) {
            if (error) {
                if (error.message.includes('UNIQUE')) {
                    return res.status(409).json({
                        message: 'Employee code already exists.'
                    });
                }

                return res.status(500).json({
                    message: 'Unable to update employee.'
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: 'Employee not found.'
                });
            }

            res.json({
                message: 'Employee updated successfully!'
            });
        }
    );
};

// DELETE EMPLOYEE
exports.deleteEmployee = (req, res) => {
    const sql = 'DELETE FROM employees WHERE id = ?';

    db.run(sql, [req.params.id], function (error) {
        if (error) {
            return res.status(500).json({
                message: 'Unable to delete employee.'
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                message: 'Employee not found.'
            });
        }

        res.json({
            message: 'Employee deleted successfully!'
        });
    });
};
