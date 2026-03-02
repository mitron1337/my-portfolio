import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const products = [
    { id: 1, name: 'Органический Чай', price: 45000, category: 'tea', img: 'https://images.unsplash.com/photo-1544787210-2213d84ad96b?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Мед Разнотравье', price: 95000, category: 'food', img: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Льняное масло', price: 60000, category: 'oil', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbadb8c5?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Мюсли запеченные', price: 35000, category: 'food', img: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Зеленый Чай Сенча', price: 55000, category: 'tea', img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Оливковое масло', price: 120000, category: 'oil', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbadb8c5?auto=format&fit=crop&w=400&q=80' }
];

const ProductList = () => {
    const { addToCart } = useCart();
    const [filter, setFilter] = useState('all');

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    return (
        <div className="catalog-container" id="catalog">
            <div className="filter-bar">
                <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>Все</button>
                <button onClick={() => setFilter('tea')} className={filter === 'tea' ? 'active' : ''}>Чай</button>
                <button onClick={() => setFilter('food')} className={filter === 'food' ? 'active' : ''}>Еда</button>
                <button onClick={() => setFilter('oil')} className={filter === 'oil' ? 'active' : ''}>Масла</button>
            </div>

            <div className="product-grid">
                {filtered.map(p => (
                    <div key={p.id} className="eco-card">
                        <div className="eco-card__img">
                            <img src={p.img} alt={p.name} />
                        </div>
                        <div className="eco-card__info">
                            <h3>{p.name}</h3>
                            <p>{p.price} сум</p>
                            <button
                                className="btn btn-secondary"
                                onClick={() => addToCart(p)}
                            >
                                В корзину
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
