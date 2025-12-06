import { useState } from "react";

function SearchMeal({ onSearch }) {
  const [value, setValue] = useState("");

  function handleChange(e) {
    const text = e.target.value;
    setValue(text);
    onSearch(text); 
  }

  return (
    <input
      type="text"
      placeholder="Search for a Drink..."
      className="textte-input"
      value={value}
      onChange={handleChange}
    />
  );
}

export default SearchMeal;