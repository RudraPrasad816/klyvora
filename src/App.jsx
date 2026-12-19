import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";

export const App = () => {
  const getPageFromHash = () => {
    const hash = window.location.hash.toLowerCase();
    if (hash.includes('register') || hash.includes('signup')) return 'register';
    if (hash.includes('login') || hash.includes('signin')) return 'login';
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#/${page}`;
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-base text-base-900 dark:bg-base-950 dark:text-base-100 font-sans antialiased">
      {currentPage === 'home' && (
        <>
          <Header onNavigate={navigate} />
          <Home />
        </>
      )}

      {currentPage === 'login' && (
        <Login onNavigate={navigate} />
      )}

      {currentPage === 'register' && (
        <Register onNavigate={navigate} />
      )}
    </div>
  );
};

export default App;
