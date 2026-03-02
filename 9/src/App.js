import React, { useState, useEffect } from 'react';
import BookingCalendar from './components/BookingCalendar';
import Gallery from './components/Gallery';

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="app">
            <header className={`header ${scrolled ? 'scrolled' : ''}`}>
                <div className="container header-content">
                    <div className="logo">LUMINA<span>SPA</span></div>
                    <nav>
                        <ul className="nav-links">
                            <li><a href="#services">Услуги</a></li>
                            <li><a href="#gallery">До/После</a></li>
                            <li><a href="#reviews">Отзывы</a></li>
                            <li><button onClick={() => setIsModalOpen(true)} className="btn btn-primary">Записаться</button></li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main>
                <section className="hero">
                    <div className="container">
                        <h1>Ваша Красота — Наше <span>Искусство</span></h1>
                        <p>Премиальный уход для тех, кто ценит совершенство.</p>
                        <button onClick={() => setIsModalOpen(true)} className="btn btn-hero">Забронировать визит</button>
                    </div>
                </section>

                <section id="gallery" className="section">
                    <div className="container">
                        <h2 className="section-title">Результаты работ</h2>
                        <Gallery />
                    </div>
                </section>

                <section id="services" className="section bg-light">
                    <div className="container">
                        <h2 className="section-title">Наши Услуги</h2>
                        <div className="services-grid">
                            <div className="service-card">
                                <h3>Уход за лицом</h3>
                                <p>От 150 000 сум</p>
                            </div>
                            <div className="service-card">
                                <h3>Макияж</h3>
                                <p>От 100 000 сум</p>
                            </div>
                            <div className="service-card">
                                <h3>Укладка</h3>
                                <p>От 80 000 сум</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-body" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
                        <BookingCalendar />
                    </div>
                </div>
            )}

            <footer className="footer">
                <div className="container">
                    <p>&copy; 2026 Developed by Mitron. LUMINA SPA & BEAUTY</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
