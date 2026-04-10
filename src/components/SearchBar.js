import { useState } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // Remove extra spaces before searching
    const trimmedCity = city.trim();

    // Do not search if input is empty
    if (!trimmedCity) {
      onSearch("");
      return;
    }

    onSearch(trimmedCity);
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        placeholder="Enter a city name"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        className="search-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}

export default SearchBar;