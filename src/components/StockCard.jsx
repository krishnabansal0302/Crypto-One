// src/components/StockCard.jsx
import React from "react";
import {StockChart }from "./StockCharts";

const StockCard = ({ name, symbol }) => {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "1rem",
      margin: "1rem",
      width: "300px"
    }}>
      <h3>{name}</h3>
      <StockChart symbol={symbol} />
    </div>
  );
};

export default StockCard;
