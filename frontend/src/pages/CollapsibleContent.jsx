
import { useState } from "react";
import "./CollapsibleContent.css";

function CollapsibleContent() {
  const [openItems, setOpenItems] = useState([0]);

  const sections = [
    {
      title: "What is Employee Management?",
      content:
        "Employee Management helps an organization maintain employee information, manage records and track employee activities."
    },
    {
      title: "Why is Employee Management important?",
      content:
        "It helps organizations maintain accurate employee records, improve productivity and simplify administrative tasks."
    },
    {
      title: "What are the benefits?",
      content:
        "The benefits include organized employee information, easier searching, better record management and improved efficiency."
    },
    {
      title: "How does the Magnus application work?",
      content:
        "The Magnus application allows administrators to add, view, edit, search and delete employee records."
    }
  ];

  const toggleSection = (index) => {
    setOpenItems((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  return (
    <div className="collapsible-page">
      <h2>Collapsible Content</h2>
      <p className="collapsible-description">
        Click each heading to expand or collapse its content.
      </p>

      <div className="accordion">
        {sections.map((section, index) => (
          <div className="accordion-item" key={index}>
            <button
              className="accordion-header"
              onClick={() => toggleSection(index)}
              aria-expanded={openItems.includes(index)}
            >
              <span>{section.title}</span>
              <span className="accordion-icon">
                {openItems.includes(index) ? "−" : "+"}
              </span>
            </button>

            {openItems.includes(index) && (
              <div className="accordion-content">
                <p>{section.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CollapsibleContent;
