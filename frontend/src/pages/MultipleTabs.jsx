
import { useState } from "react";
import "./MultipleTabs.css";

function MultipleTabs() {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = [
    { id: "home", label: "Home" },
    { id: "profile", label: "Profile" },
    { id: "messages", label: "Messages" },
    { id: "settings", label: "Settings" }
  ];

  const tabContent = {
    home: {
      title: "Home",
      description: "Welcome to the Multiple Tabs section.",
      content: "This is the home tab. You can switch between different tabs using the navigation above."
    },
    profile: {
      title: "Profile",
      description: "Your profile information.",
      content: "Name: Admin\nRole: Administrator\nDepartment: Management"
    },
    messages: {
      title: "Messages",
      description: "Your messages.",
      content: "You have no new messages at the moment."
    },
    settings: {
      title: "Settings",
      description: "Manage your settings.",
      content: "You can manage your account preferences and application settings here."
    }
  };

  return (
    <div className="multiple-tabs-page">

      <h2>Multiple Tabs</h2>
      <p className="tabs-description">
        Click the tabs below to view different content.
      </p>

      <div className="tabs-container">

        <div className="tabs-navigation">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={
                activeTab === tab.id
                  ? "tab-button active"
                  : "tab-button"
              }
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          <h3>{tabContent[activeTab].title}</h3>

          <p className="tab-subtitle">
            {tabContent[activeTab].description}
          </p>

          <p className="tab-text">
            {tabContent[activeTab].content}
          </p>
        </div>

      </div>

    </div>
  );
}

export default MultipleTabs;
