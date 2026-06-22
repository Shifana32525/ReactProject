import { useState } from "react";

const Search = ({ onSearch }) => {
  const [cityInput, setCityInput] = useState("");

  const handleSearchClick = () => {
    if (cityInput.trim() !== "") {
      onSearch(cityInput.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && cityInput.trim() !== "") {
      onSearch(cityInput.trim());
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Enter city name..."
        value={cityInput}
        onChange={(e) => setCityInput(e.target.value)}
        onKeyDown={handleKeyPress}
      />
      <button className="search-button" onClick={handleSearchClick}>
        Search
      </button>
    </div>
  );
};

export default Search;
