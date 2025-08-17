// src/components/StockPage.jsx
import React from "react";
import {StockChart} from "./StockCharts";

const StockPage = () => {
  return (
    <div>
      <h2>Reliance Industries (BSE)</h2>
      <StockChart symbol="RELIANCE.BSE" />
    </div>
  );
};

export default StockPage;
