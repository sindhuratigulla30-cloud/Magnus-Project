
import { useEffect, useState } from "react";
import { getEmployees } from "./api";
import EmployeeForm from "./EmployeeForm";

import MultipleTabs from "./pages/MultipleTabs";
import Menu from "./pages/Menu";
import Autocomplete from "./pages/Autocomplete";
import CollapsibleContent from "./pages/CollapsibleContent";
import Images from "./pages/Images";
import Slider from "./pages/Slider";
import Tooltips from "./pages/Tooltips";
import Popups from "./pages/Popups";
import Links from "./pages/Links";
import CSSProperties from "./pages/CSSProperties";
import Iframes from "./pages/Iframes";

import "./App.css";

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "multipleTabs", label: "Multiple Tabs", icon: "▤" },
  { id: "menu", label: "Menu", icon: "☰" },
  { id: "autocomplete", label: "Autocomplete", icon: "⌕" },
  { id: "collapsibleContent", label: "Collapsible Content", icon: "⊞" },
  { id: "images", label: "Images", icon: "▧" },
  { id: "slider", label: "Slider", icon: "◉" },
  { id: "tooltips", label: "Tooltips", icon: "ⓘ" },
  { id: "popups", label: "Popups", icon: "▣" },
  { id: "links", label: "Links", icon: "↗" },
  { id: "cssProperties", label: "CSS Properties", icon: "⚙" },
  { id: "iframes", label: "iFrames", icon: "▣" }
];

function BackToDashboard({ onClick }) {
  return (
    <button className="view-btn" onClick={onClick}>
      ← Back to Dashboard
    </button>
  );
}

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [currentPage, setCurrentPage] = useState("dashboard");

  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getEmployees();
      setEmployees(data);
    } catch {
      setError("Unable to load employees. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const fetchInitialEmployees = async () => {
      try {
        const data = await getEmployees();

        if (!cancelled) {
          setEmployees(data);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load employees. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchInitialEmployees();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleEmployeeAdded = (newEmployee) => {
    setEmployees((previous) => [newEmployee, ...previous]);
    setShowForm(false);
  };

  const handleEmployeeUpdated = (updatedEmployee) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        employee._id === updatedEmployee._id
          ? updatedEmployee
          : employee
      )
    );

    setEditingEmployee(null);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
  };

  const handleDeleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/employees/${id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to delete employee"
        );
      }

      setEmployees((previous) =>
        previous.filter((employee) => employee._id !== id)
      );

      alert("Employee deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch = [
      employee.firstName,
      employee.lastName,
      employee.mobileNo,
      employee.email,
      employee.country,
      employee.city
    ].some((value) =>
      String(value || "").toLowerCase().includes(search)
    );

    const matchesGender =
      genderFilter === "All" ||
      employee.gender === genderFilter;

    return matchesSearch && matchesGender;
  });

  const activeEmployees = employees.filter(
    (employee) => employee.status !== "Inactive"
  );

  const departments = new Set(
    employees.map((employee) => employee.department).filter(Boolean)
  ).size;

  const pageTitles = {
    dashboard: "Dashboard",
    multipleTabs: "Multiple Tabs",
    menu: "Menu",
    autocomplete: "Autocomplete",
    collapsibleContent: "Collapsible Content",
    images: "Images",
    slider: "Slider",
    tooltips: "Tooltips",
    popups: "Popups",
    links: "Links",
    cssProperties: "CSS Properties",
    iframes: "iFrames"
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "multipleTabs":
        return <MultipleTabs />;
      case "menu":
        return <Menu />;
      case "autocomplete":
        return <Autocomplete />;
      case "collapsibleContent":
        return <CollapsibleContent />;
      case "images":
        return <Images />;
      case "slider":
        return <Slider />;
      case "tooltips":
        return <Tooltips />;
      case "popups":
        return <Popups />;
      case "links":
        return <Links />;
      case "cssProperties":
        return <CSSProperties />;
      case "iframes":
        return <Iframes />;
      default:
        return null;
    }
  };

  return (
    <div className="app">

      {/* Left Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-brand">
          <h2>MAGNUS</h2>
          <span>Employee Management</span>
        </div>

        <div className="sidebar-menu">
          <p className="sidebar-heading">MAIN MENU</p>

          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-link ${
                currentPage === item.id ? "active" : ""
              }`}
              onClick={() => setCurrentPage(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <span>Magnus Management System</span>
          <small>Version 1.0</small>
        </div>

      </aside>

      {/* Right Main Area */}
      <div className="main-area">

        {/* Top Header */}
        <header className="topbar">
          <div className="topbar-title">
            <h2>{pageTitles[currentPage]}</h2>
            <p>Welcome to Magnus Employee Management System</p>
          </div>

          <div className="user-section">
            <span className="admin-label">Welcome, Admin</span>

            <button
              className="logout-btn"
              onClick={() => setCurrentPage("dashboard")}
            >
              Logout
            </button>
          </div>
        </header>

        {/* Dashboard */}
        {currentPage === "dashboard" && (
          <main className="dashboard">

            <div className="page-heading">
              <div>
                <h1>Dashboard</h1>
                <p>
                  Welcome to Magnus Employee Management System.
                </p>
              </div>

              <button
                className="primary-btn"
                onClick={() => setShowForm(true)}
              >
                + Add Employee
              </button>
            </div>

            {/* Statistics */}
            <section className="stats-grid">

              <div className="stat-card">
                <span>👥</span>
                <p>Total Employees</p>
                <h2>{employees.length}</h2>
              </div>

              <div className="stat-card">
                <span>✓</span>
                <p>Active Employees</p>
                <h2>{activeEmployees.length}</h2>
              </div>

              <div className="stat-card">
                <span>🏢</span>
                <p>Departments</p>
                <h2>{departments}</h2>
              </div>

            </section>

            {/* Employee Management */}
            <section className="employee-section">

              <div className="section-heading">
                <h2>Employee Management</h2>

                <button
                  className="view-btn"
                  onClick={loadEmployees}
                >
                  Refresh
                </button>
              </div>

              {/* Search and Filter */}
              <div className="employee-controls">

                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by name, email, mobile, city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                  className="filter-select"
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                >
                  <option value="All">All Genders</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>

                <button
                  className="view-btn"
                  onClick={() => {
                    setSearchTerm("");
                    setGenderFilter("All");
                  }}
                >
                  Clear
                </button>

              </div>

              {/* Loading, Error and Employee Data */}
              {loading ? (
                <p className="message">Loading employees...</p>
              ) : error ? (
                <p className="error-message">{error}</p>
              ) : filteredEmployees.length === 0 ? (

                <div className="empty-state">
                  <span>👤</span>
                  <h3>No Employees Found</h3>

                  <p>
                    {employees.length === 0
                      ? "Start by adding your first employee."
                      : "Try changing your search or filter."}
                  </p>

                  {employees.length === 0 && (
                    <button
                      className="primary-btn"
                      onClick={() => setShowForm(true)}
                    >
                      + Add Employee
                    </button>
                  )}
                </div>

              ) : (

                <>
                  <p className="result-count">
                    Showing {filteredEmployees.length} of{" "}
                    {employees.length} employees
                  </p>

                  <div className="employee-table-wrapper">

                    <table className="employee-table">

                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Employee Name</th>
                          <th>Mobile</th>
                          <th>Email</th>
                          <th>Gender</th>
                          <th>Birth Date</th>
                          <th>Country</th>
                          <th>City</th>
                          <th>Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredEmployees.map((employee, index) => (
                          <tr key={employee._id}>
                            <td>{index + 1}</td>

                            <td>
                              {employee.firstName} {employee.lastName}
                            </td>

                            <td>{employee.mobileNo}</td>
                            <td>{employee.email}</td>
                            <td>{employee.gender}</td>

                            <td>
                              {employee.birthDate
                                ? new Date(
                                    employee.birthDate
                                  ).toLocaleDateString()
                                : "-"}
                            </td>

                            <td>{employee.country}</td>
                            <td>{employee.city}</td>

                            <td>
                              <button
                                className="edit-btn"
                                onClick={() =>
                                  handleEditEmployee(employee)
                                }
                              >
                                Edit
                              </button>

                              <button
                                className="delete-btn"
                                onClick={() =>
                                  handleDeleteEmployee(employee._id)
                                }
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>

                    </table>

                  </div>
                </>
              )}

            </section>
          </main>
        )}

        {/* Other More Menu Pages */}
        {currentPage !== "dashboard" && (
          <main className="dashboard">
            <BackToDashboard
              onClick={() => setCurrentPage("dashboard")}
            />

            <div className="page-content">
              {renderCurrentPage()}
            </div>
          </main>
        )}

        {/* Footer */}
        <footer>
          © 2026 Magnus Employee Management System
        </footer>

      </div>

      {/* Add Employee Modal */}
      {showForm && (
        <EmployeeForm
          onClose={() => setShowForm(false)}
          onEmployeeAdded={handleEmployeeAdded}
        />
      )}

      {/* Edit Employee Modal */}
      {editingEmployee && (
        <EmployeeForm
          employee={editingEmployee}
          onClose={() => setEditingEmployee(null)}
          onEmployeeUpdated={handleEmployeeUpdated}
        />
      )}

    </div>
  );
}

export default App;
