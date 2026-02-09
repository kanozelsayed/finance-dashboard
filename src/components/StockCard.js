import React from "react";
import "./StockCard.css";
function StockCard({ symbol, stock }) {


      if (!stock) {
    return <div className="stock-card loading">Loading...</div>;
  }
  return (
    <div className="stock-card">
      <h2>{symbol}</h2>
      <p>
        <strong>Current Price:</strong> ${stock.c}
      </p>
      <p>
        <strong>High:</strong> ${stock.h}
      </p>
      <p>
        <strong>Low:</strong> ${stock.l}
      </p>
      <p>
        <strong>Open:</strong> ${stock.o}
      </p>
      <p>
        <strong>Previous Close:</strong> ${stock.pc}
      </p>
    </div>
  );
}
export default StockCard;
