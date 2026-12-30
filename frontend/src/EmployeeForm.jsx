
import { useState } from "react";
import "./EmployeeForm.css";

function EmployeeForm({
  onClose,
  onEmployeeAdded,
  employee,
  onEmployeeUpdated
}) {
  const [formData, setFormData] = useState({
    firstName: employee?.firstName || "",
    lastName: employee?.lastName || "",
    mobileNo: employee?.mobileNo || "",
    email: employee?.email || "",
    gender: employee?.gender || "",
    birthDate: employee?.birthDate
      ? new Date(employee.birthDate).toISOString().split("T")[0]
      : "",
    country: employee?.country || "",
    city: employee?.city || ""
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const isEditing = Boolean(employee);

      const response = await fetch(
        isEditing
          ? `http://localhost:5000/api/employees/${employee._id}`
          : "http://localhost:5000/api/employees",
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to save employee"
        );
      }

      if (isEditing) {
        onEmployeeUpdated(result.data);
      } else {
        onEmployeeAdded(result.data);
      }

      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="employee-form">

        <div className="form-heading">
          <h2>{employee ? "Edit Employee" : "Add Employee"}</h2>

          <button type="button" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <label>
              First Name
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Last Name
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Mobile Number
              <input
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email ID
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Gender
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label>
              Birth Date
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Country
              <input
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              City
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </label>

          </div>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <div className="form-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : employee
                  ? "Update Employee"
                  : "Save Employee"}
            </button>

          </div>
        </form>

      </div>
    </div>
  );
}

export default EmployeeForm;
