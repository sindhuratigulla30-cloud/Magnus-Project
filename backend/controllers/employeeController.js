const mongoose = require("mongoose");
const Employee = require("../models/Employee");

const allowedFields = [
  "firstName",
  "lastName",
  "mobileNo",
  "email",
  "gender",
  "birthDate",
  "country",
  "city"
];

const validateEmployeeData = (data, isUpdate = false) => {
  const errors = [];

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return ["Invalid employee data"];
  }

  const unknownFields = Object.keys(data).filter(
    (field) => !allowedFields.includes(field)
  );

  if (unknownFields.length) {
    errors.push(`Invalid fields: ${unknownFields.join(", ")}`);
  }

  if (!isUpdate) {
    allowedFields.forEach((field) => {
      if (
        data[field] === undefined ||
        data[field] === null ||
        String(data[field]).trim() === ""
      ) {
        errors.push(`${field} is required`);
      }
    });
  }

  if (data.firstName !== undefined && !String(data.firstName).trim()) {
    errors.push("First name cannot be empty");
  }

  if (data.lastName !== undefined && !String(data.lastName).trim()) {
    errors.push("Last name cannot be empty");
  }

  if (data.email !== undefined) {
    const email = String(data.email).trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("Please enter a valid email address");
    }
  }

  if (data.mobileNo !== undefined) {
    const mobile = String(data.mobileNo).trim();

    if (!/^\+?[0-9]{7,15}$/.test(mobile)) {
      errors.push("Please enter a valid mobile number");
    }
  }

  if (data.gender !== undefined &&
      !["Male", "Female", "Other"].includes(data.gender)) {
    errors.push("Gender must be Male, Female or Other");
  }

  if (data.birthDate !== undefined) {
    const date = new Date(data.birthDate);

    if (Number.isNaN(date.getTime())) {
      errors.push("Please enter a valid birth date");
    } else if (date > new Date()) {
      errors.push("Birth date cannot be in the future");
    }
  }

  ["country", "city"].forEach((field) => {
    if (data[field] !== undefined && !String(data[field]).trim()) {
      errors.push(`${field} cannot be empty`);
    }
  });

  return errors;
};

// CREATE EMPLOYEE
const createEmployee = async (req, res) => {
  try {
    const errors = validateEmployeeData(req.body);

    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors
      });
    }

    const employeeData = {};

    allowedFields.forEach((field) => {
      employeeData[field] = req.body[field];
    });

    const employee = await Employee.create(employeeData);

    return res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An employee with this email already exists"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create employee"
    });
  }
};

// GET ALL EMPLOYEES
const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: employees.length,
      data: employees
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch employees"
    });
  }
};

// UPDATE EMPLOYEE
const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID"
      });
    }

    const errors = validateEmployeeData(req.body, true);

    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors
      });
    }

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update"
      });
    }

    const employee = await Employee.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employee
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An employee with this email already exists"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update employee"
    });
  }
};

// DELETE EMPLOYEE
const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID"
      });
    }

    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete employee"
    });
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
  updateEmployee,
  deleteEmployee
};
