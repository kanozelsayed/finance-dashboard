import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import StockCard from "./components/StockCard";
import NewsGrid from "./components/NewsGrid";
import CountryList from "./components/CountryList";
import Navbar from "./components/Navbar";
import NewsPage from "./components/NewsPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const API_KEY = process.env.REACT_APP_FINNHUB_KEY;
  console.log("API Key:", API_KEY);

  const [symbol, setSymbol] = useState("AAPL");
  const [stock, setStock] = useState(null);
  const [news, setNews] = useState([]);
  const [cryptoList, setCryptoList] = useState([]);
  const [loadingCrypto, setLoadingCrypto] = useState(true);
  const [loadingNews, setLoadingNews] = useState(true);

  // Fetch stock
  useEffect(() => {
    const fetchStock = async () => {
      try {
        const res = await axios.get(
          `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
        );
        setStock(res.data);
      } catch (err) {
        console.error("Error fetching stock:", err);
      }
    };
    fetchStock();
  }, [symbol, API_KEY]);

  // Fetch all news (without slicing)
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          `https://finnhub.io/api/v1/news?category=general&token=${API_KEY}`
        );
        setNews(res.data); 
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoadingNews(false);
      }
    };
    fetchNews();
  }, [API_KEY]);

  // Fetch crypto data
  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const res = await axios.get(
          `https://finnhub.io/api/v1/crypto/symbol?exchange=binance&token=${API_KEY}`
        );
        setCryptoList(res.data.slice(0, 10));
      } catch (err) {
        console.error("Error fetching crypto data:", err);
      } finally {
        setLoadingCrypto(false);
      }
    };
    fetchCrypto();
  }, [API_KEY]);

  return (
    <Router>
      <div className="app">
        <Navbar />

        <Routes>
          
          <Route
            path="/"
            element={
              <>
                <header className="header">
                  {/* <h1>Finance Dashboard</h1> */}

                  {/* Dropdown */}
                  <select
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value)}
                    className="symbol-dropdown"
                  >
                    <option value="AAPL">Apple (AAPL)</option>
                    <option value="MSFT">Microsoft (MSFT)</option>
                    <option value="GOOGL">Google (GOOGL)</option>
                    <option value="AMZN">Amazon (AMZN)</option>
                    <option value="TSLA">Tesla (TSLA)</option>
                    <option value="META">Meta (META)</option>
                    <option value="NFLX">Netflix (NFLX)</option>
                    <option value="NVDA">NVIDIA (NVDA)</option>
                  </select>

                  <input
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                    className="symbol-input"
                    placeholder="Enter symbol"
                  />
                </header>

                <main className="main">
                  {/* Stock Section */}
                  <section className="left">
                    <StockCard symbol={symbol} stock={stock} />
                  </section>

                  {/* News Section */}
                  <aside className="right">
                    <h3>Latest News</h3>

                    {loadingNews ? (
                      <p>Loading news...</p>
                    ) : news.length === 0 ? (
                      <p>No news available</p>
                    ) : (
                      <NewsGrid news={news.slice(0, 3)} /> 
                    )}
                  </aside>
                </main>

                {/* Crypto Table */}
                <section className="crypto-section">
                  <h2>Crypto Symbols (Binance)</h2>
                  {loadingCrypto ? (
                    <p>Loading...</p>
                  ) : (
                    <table className="crypto-table">
                      <thead>
                        <tr>
                          <th>Symbol</th>
                          <th>Base</th>
                          <th>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cryptoList.map((coin, index) => (
                          <tr key={index}>
                            <td>{coin.symbol}</td>
                            <td>{coin.displaySymbol}</td>
                            <td>{coin.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </section>
              </>
            }
          />

          
          <Route path="/countries" element={<CountryList />} />

          
          <Route path="/news" element={<NewsPage news={news.slice(0, 12)} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
