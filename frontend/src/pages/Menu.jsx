
import { useState } from "react";
import "./Menu.css";

function Menu() {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [expandedMenu, setExpandedMenu] = useState("");

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard"
    },
    {
      id: "employees",
      label: "Employees",
      children: [
        { id: "allEmployees", label: "All Employees" },
        { id: "addEmployee", label: "Add Employee" },
        { id: "searchEmployee", label: "Search Employees" }
      ]
    },
    {
      id: "reports",
      label: "Reports",
      children: [
        { id: "employeeReport", label: "Employee Report" },
        { id: "attendanceReport", label: "Attendance Report" }
      ]
    },
    {
      id: "settings",
      label: "Settings"
    }
  ];

  const handleMenuClick = (item) => {
    if (item.children) {
      setExpandedMenu(
        expandedMenu === item.id ? "" : item.id
      );
    } else {
      setActiveMenu(item.id);
    }
  };

  const handleSubMenuClick = (item) => {
    setActiveMenu(item.id);
  };

  return (
    <div className="menu-page">

      <h2>Menu</h2>
      <p className="menu-description">
        Explore the interactive menu and submenu options.
      </p>

      <div className="menu-demo">

        <aside className="menu-sidebar">

          <h3>Navigation Menu</h3>

          {menuItems.map((item) => (
            <div className="menu-group" key={item.id}>

              <button
                className={
                  activeMenu === item.id
                    ? "menu-item active"
                    : "menu-item"
                }
                onClick={() => handleMenuClick(item)}
              >
                <span>{item.label}</span>

                {item.children && (
                  <span className="menu-arrow">
                    {expandedMenu === item.id ? "−" : "+"}
                  </span>
                )}
              </button>

              {item.children && expandedMenu === item.id && (
                <div className="submenu">

                  {item.children.map((subItem) => (
                    <button
                      key={subItem.id}
                      className={
                        activeMenu === subItem.id
                          ? "submenu-item active"
                          : "submenu-item"
                      }
                      onClick={() => handleSubMenuClick(subItem)}
                    >
                      {subItem.label}
                    </button>
                  ))}

                </div>
              )}

            </div>
          ))}

        </aside>

        <div className="menu-content">

          <h3>
            {menuItems
              .flatMap((item) => [
                item,
                ...(item.children || [])
              ])
              .find((item) => item.id === activeMenu)?.label}
          </h3>

          <p>
            You selected the{" "}
            <strong>
              {menuItems
                .flatMap((item) => [
                  item,
                  ...(item.children || [])
                ])
                .find((item) => item.id === activeMenu)?.label}
            </strong>{" "}
            menu.
          </p>

          <p>
            Click another menu item to change the selected content.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Menu;
