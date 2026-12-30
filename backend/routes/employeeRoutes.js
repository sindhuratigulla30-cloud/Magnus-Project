
const express = require("express");
const router = express.Router();

const {
  createEmployee,
  getAllEmployees,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");

// Create employee
router.post("/", createEmployee);

// Get all employees
router.get("/", getAllEmployees);

// Update employee by ID
router.put("/:id", updateEmployee);

// Delete employee by ID
router.delete("/:id", deleteEmployee);

module.exports = router;
