import { Route,Router,Routes } from 'react-router-dom';
import './App.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { NewsPage } from './components/NewsPage';
import Stocks from './components/Stocks';
import StockList from './components/StockList';
import StockPage from './components/StockPage';
function App() {
  return (
    <div className="app">
    <Header/>
    <main>
      <Routes>
        <Route path="/" element={<Hero/>}/>
        <Route path="/news" element={<NewsPage />} />
        <Route path="/stocks" element={<Stocks/>}/>
        <Route path="/stockPage" element={<StockPage/>}></Route>
        <Route path="/stockList" element={<StockList/>}></Route>
      </Routes>
    </main>
    <Footer/>
    </div>
  );
}

export default App;
