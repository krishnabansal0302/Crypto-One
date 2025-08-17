import React from "react";
import "./NewsCard.css";

export const NewsCard = ({ article }) => {
  return (
    <div className="news-card">
      {article.image_url && (
        <img src={article.image_url} alt={article.title} className="news-image" />
      )}
      <div className="news-content">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <a href={article.url} target="_blank" rel="noopener noreferrer">
          Read more →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
