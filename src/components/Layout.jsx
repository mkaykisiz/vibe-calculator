import React from 'react';
import { Link } from 'react-router-dom';
import SeoUpdater from './SeoUpdater';

const Layout = ({ children }) => {
    return (
        <div className="app-container">
            <SeoUpdater />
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
                    <p>© {new Date().getFullYear()} Hesaplama Uzmanı · <a href="https://www.vimodes.com/">Vimodes</a> araçlarından biri. Tüm hakları saklıdır.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
