
import { useState } from "react";
import "./Autocomplete.css";

function Autocomplete() {
  const suggestions = [
    "India",
    "United States",
    "United Kingdom",
    "Australia",
    "Canada",
    "Germany",
    "France",
    "Japan",
    "Singapore",
    "United Arab Emirates",
    "Brazil",
    "China",
    "Italy",
    "New Zealand",
    "South Africa"
  ];

  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("");

  const filteredSuggestions = suggestions.filter((country) =>
    country.toLowerCase().includes(inputValue.trim().toLowerCase())
  );

  const handleChange = (e) => {
    setInputValue(e.target.value);
    setSelectedCountry("");
    setShowSuggestions(true);
  };

  const handleSelect = (country) => {
    setInputValue(country);
    setSelectedCountry(country);
    setShowSuggestions(false);
  };

  return (
    <div className="autocomplete-page">

      <h2>Autocomplete</h2>

      <p className="autocomplete-description">
        Start typing a country name to see matching suggestions.
      </p>

      <div className="autocomplete-container">

        <label htmlFor="country-search">
          Search Country
        </label>

        <input
          id="country-search"
          type="text"
          placeholder="Type a country name..."
          value={inputValue}
          onChange={handleChange}
          onFocus={() => setShowSuggestions(true)}
          autoComplete="off"
        />

        {showSuggestions && inputValue.trim() !== "" && (
          <div className="autocomplete-suggestions">

            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((country) => (
                <button
                  type="button"
                  key={country}
                  className="autocomplete-option"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSelect(country)}
                >
                  {country}
                </button>
              ))
            ) : (
              <p className="no-suggestions">
                No matching countries found.
              </p>
            )}

          </div>
        )}

      </div>

      {selectedCountry && (
        <div className="selected-country">
          <span>✓</span>
          Selected Country: <strong>{selectedCountry}</strong>
        </div>
      )}

    </div>
  );
}

export default Autocomplete;
