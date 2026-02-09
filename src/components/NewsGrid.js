import React from "react";
import "./NewsGrid.css";
function NewsGrid({ news }) {

      if (!news || news.length === 0) {
    return <div className="news-grid">No news available</div>;
  }

    return (
    <div className="news-grid">
      {news.map((item, index) => (
        <div 
          key={index} 
          className="news-card"
          onClick={() => window.open(item.url, "_blank")} //clickable
        >
          <img src={item.image} alt={item.headline} /> 
          <h4>{item.headline}</h4>    
          {/* item : img, ad , summary, link */}
          {/*  */}
          <p>{item.summary.slice(0, 50)}...</p>
          <a href={item.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
            Read more 
          </a>
        </div>
        // target="_blank" news in new tab
        // rel="noopener noreferrer" imp for safety (tabnabbing)
      ))}
    </div>
  );
}

export default NewsGrid;
