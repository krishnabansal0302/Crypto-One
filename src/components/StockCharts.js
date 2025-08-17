// src/components/StockChart.jsx
import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const StockChart = ({ symbol }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        const response = await fetch(
          `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=1day&apikey=${process.env.REACT_APP_TWELVE_API_KEY}&outputsize=30`
        );
        const data = await response.json();

        if (!data.values) {
          console.error("No data:", data);
          setLoading(false);
          return;
        }

        const labels = data.values.map(item => item.datetime).reverse();
        const prices = data.values.map(item => parseFloat(item.close)).reverse();

        setChartData({
          labels,
          datasets: [
            {
              label: `${symbol} Price`,
              data: prices,
              borderColor: "#4e73df",
              backgroundColor: "rgba(78, 115, 223, 0.2)",
              fill: true,
              tension: 0.3
            }
          ]
        });
        setLoading(false);
      } catch (error) {
        console.error("Error fetching stock data", error);
        setLoading(false);
      }
    };

    fetchStockData();
  }, [symbol]);

  if (loading) return <p>Loading chart...</p>;
  if (!chartData) return <p>No chart data available</p>;

  return <Line data={chartData} />;
};


