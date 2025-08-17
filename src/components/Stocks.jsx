// src/components/Stocks.jsx
import React from "react";
import StockCard from "./StockCard";

const stockList = [
  { symbol: "AAPL", name: "Apple Inc." },
  { symbol: "TCS.NSE", name: "Tata Consultancy Services" },
  { symbol: "RELIANCE.BSE", name: "Reliance Industries" }
];

const Stocks = () => {
  return (
    <div>
      <h2>Stock Market Dashboard</h2>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        {stockList.map(stock => (
          <StockCard
            key={stock.symbol}
            name={stock.name}
            symbol={stock.symbol}
            
            
          />
        ))}
      </div>
    </div>
  );
};

export default Stocks;
