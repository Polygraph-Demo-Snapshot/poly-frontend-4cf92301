import './styles.css';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { ProductDetailPage } from '@polydemo/products';
import { getAppTitle } from './api/app-title';

const FALLBACK_APP_TITLE = 'PolyShopping';

export function App() {
  const [title, setTitle] = useState(FALLBACK_APP_TITLE);

  useEffect(() => {
    let active = true;

    getAppTitle()
      .then((appTitle) => {
        if (active) setTitle(appTitle);
      })
      .catch(() => {
        if (active) setTitle(FALLBACK_APP_TITLE);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar title={title} />
        <main className="grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
          </Routes>
        </main>
        <Footer title={title} />
      </div>
    </Router>
  );
}

export default App;
