import React, { useEffect, useState } from "react";
import NewsCard from "./NewsCard";
import "./NewsPage.css";

export const NewsPage = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`https://api.marketaux.com/v1/news/all?language=en&api_token=${process.env.REACT_APP_MARKETAUX_API_KEY}`)
      .then((res) => res.json())
      .then((data) => setArticles(data.data || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="news-page">
      <h2>Latest Financial News</h2>
      <div className="news-list">
        {articles.map((article, index) => (
          <NewsCard key={index} article={article} />
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
