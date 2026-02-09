import React from "react";
import "./NewsPage.css";

function NewsPage({ news }) {
  if (!news || news.length === 0) {
    return <div className="no-news">No news available</div>;
  }

  return (
    <div className="news-page">
      <h2>Latest News</h2>
      {news.map((item, index) => (
        <div
          key={index}
          className="news-item"
          onClick={() => window.open(item.url, "_blank")}
        >
          {item.image && <img src={item.image} alt={item.headline} />}
          <div className="news-item-content">
            <h4>{item.headline}</h4>
            <p>{item.summary}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              Read more 
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NewsPage;
