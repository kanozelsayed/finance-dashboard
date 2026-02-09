import React, { useEffect, useState } from "react";
import "./CountryList.css";

function CountryList() {
  const [countries, setCountries] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" }); 

  useEffect(() => {
    const apiKey = "d3vkk31r01qnbogt30ugd3vkk31r01qnbogt30v0";
    fetch("https://finnhub.io/api/v1/country?token=" + apiKey)
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.error("Error fetching countries:", err));
  }, []);

  
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedCountries = [...countries].sort((a, b) => {
  if (!sortConfig.key) return 0;

  const key = sortConfig.key;
  let A = a[key];
  let B = b[key];

  
  const isEmptyA = A === null || A === undefined || A === "";
  const isEmptyB = B === null || B === undefined || B === "";

  
  const numA = parseFloat(A);
  const numB = parseFloat(B);
  const aIsNumber = !isNaN(numA);
  const bIsNumber = !isNaN(numB);

  
  if (aIsNumber && bIsNumber) {
    if (numA < numB) return sortConfig.direction === "asc" ? -1 : 1;
    if (numA > numB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  }

  
  if (isEmptyA || isEmptyB) {
    if (isEmptyA && isEmptyB) return 0;
    
    if (isEmptyA) return sortConfig.direction === "asc" ? 1 : -1;
    if (isEmptyB) return sortConfig.direction === "asc" ? -1 : 1;
  }

  //(case-insensitive)
  const strA = String(A).toLowerCase();
  const strB = String(B).toLowerCase();
  // compare alphabetic  
  if (strA < strB) return sortConfig.direction === "asc" ? -1 : 1;
  if (strA > strB) return sortConfig.direction === "asc" ? 1 : -1;
  return 0;
});


  return (
    <div className="country-list">
      <h2>Country Metadata</h2>
      <table>
        <thead>
          <tr>
            
            <th onClick={() => handleSort("country")}>Country</th>
            <th onClick={() => handleSort("currencyCode")}>Currency</th>
            <th onClick={() => handleSort("region")}>Region</th>
            <th onClick={() => handleSort("rating")}>Rating</th>
            <th onClick={() => handleSort("equityRiskPremium")}>Equity Risk Premium</th>
          </tr>
        </thead>
        <tbody>
          {sortedCountries.map((c, i) => (
            <tr key={i}>
              <td>{c.country || "N/A"}</td>
              <td>
                {c.currencyCode || "N/A"} ({c.currency || "N/A"})
              </td>
              <td>{c.region || "N/A"}</td>
              <td>{c.rating || "N/A"}</td>
              <td>{c.equityRiskPremium || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CountryList;
