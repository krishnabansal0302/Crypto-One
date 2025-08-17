// src/components/StockList.jsx
// src/components/StockList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StockList.css";

const stocks = [
  "AAPL", "MSFT", "GOOGL", "AMZN", "TSLA",
  "META", "NVDA", "NFLX", "AMD", "INTC",
  "IBM", "ORCL", "ADBE", "PYPL", "SHOP",
  "SQ", "UBER", "LYFT", "BABA", "PINS"
];
const API_KEY = "d2fi2u9r01qustakttvgd2fi2u9r01qustaktu00";

export default function StockList() {
  const [stockData, setStockData] = useState([]);

  const fetchData = async () => {
    try {
      const results = await Promise.all(
        stocks.map(async (symbol) => {
          const res = await axios.get(
            `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
          );
          const data = res.data;

          // Example: using fake values for costBasis & shares just for display
          const costBasis = 200; // pretend you bought at $200
          const shares = 10; // pretend you own 10 shares

          const currentValue = data.c * shares;
          const gainLoss = ((data.c - costBasis) / costBasis) * 100;
          const dayChange = ((data.c - data.pc) / data.pc) * 100;

          return {
            name: symbol, // could fetch real company name via another API call
            symbol,
            price: data.c,
            priceChange: ((data.c - data.o) / data.o) * 100,
            currentValue,
            dayChange,
            costBasis: costBasis * shares,
            gainLoss
          };
        })
      );
      setStockData(results);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // every 10 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="stock-table-container">
      <span>Stocks</span>
      <table className="stock-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Symbol</th>
            <th>Price</th>
            <th>Price Change</th>
            <th>Current Value</th>
            <th>Day Change</th>
            <th>Cost Basis</th>
            <th>Gain/Loss</th>
          </tr>
        </thead>
        <tbody>
          {stockData.map((stock, index) => (
            <tr key={index}>
              <td>{stock.name}</td>
              <td>{stock.symbol}</td>
              <td>${stock.price.toFixed(2)}</td>
              <td className={stock.priceChange >= 0 ? "positive" : "negative"}>
                {stock.priceChange.toFixed(2)}%
              </td>
              <td>${stock.currentValue.toLocaleString()}</td>
              <td className={stock.dayChange >= 0 ? "positive" : "negative"}>
                {stock.dayChange.toFixed(2)}%
              </td>
              <td>${stock.costBasis.toLocaleString()}</td>
              <td className={stock.gainLoss >= 0 ? "positive" : "negative"}>
                {stock.gainLoss.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
