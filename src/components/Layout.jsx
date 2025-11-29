import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
    return (
        <div className="app-container">
            <nav className="navbar">
                <div className="container nav-content">
                    <Link to="/" className="nav-logo">
                        Hesaplama Uzmanı
                    </Link>
                    <div className="nav-links">
                        <Link to="/" className="btn btn-secondary">
                            Ana Sayfa
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="main-content">
                <div className="container">
                    {children}
                </div>
            </main>

            <footer className="footer">
                <div className="container">
                    <p>© 2024 Hesaplama Uzmanı. Tüm hakları saklıdır.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
