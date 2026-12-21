
const express = require('express');
const router = express.Router();

const employeeController = require('../controllers/employeecontroller');

const {
    isAuthenticated,
    isAdmin
} = require('../middleware/authmiddleware');

// Protect all employee routes
router.use(isAuthenticated, isAdmin);

// CREATE
router.post('/', employeeController.addEmployee);

// READ ALL
router.get('/', employeeController.getEmployees);

// READ SINGLE
router.get('/:id', employeeController.getEmployeeById);

// UPDATE
router.put('/:id', employeeController.updateEmployee);

// DELETE
router.delete('/:id', employeeController.deleteEmployee);

module.exports = router;
