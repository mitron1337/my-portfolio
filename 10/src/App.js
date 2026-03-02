import React from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';

function App() {
    return (
        <div className="app">
            <Navbar />

            <main>
                <section className="hero-eco">
                    <div className="container">
                        <h1>Здоровое Питание <br />для <span>Здоровой Жизни</span></h1>
                        <p>100% органические продукты с доставкой на дом.</p>
                        <a href="#catalog" className="btn btn-hero">Перейти к покупкам</a>
                    </div>
                </section>

                <section className="section">
                    <div className="container">
                        <h2 className="section-title">Каталог Продуктов</h2>
                        <ProductList />
                    </div>
                </section>

                <section id="blog" className="section bg-light">
                    <div className="container">
                        <h2 className="section-title">Эко-Блог</h2>
                        <div className="blog-grid">
                            <div className="blog-card">
                                <h3>Как выбрать правильный мед?</h3>
                                <p>Советы наших экспертов о том, как отличить натуральный продукт от подделки.</p>
                            </div>
                            <div className="blog-card">
                                <h3>Польза мюслей на завтрак</h3>
                                <p>Энергия на весь день и правильное пищеварение начинается с утра.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer-eco">
                <div className="container">
                    <p>&copy; 2026 Developed by Mitron. ECOSHOP. Мы заботимся о природе и вашем здоровье.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
