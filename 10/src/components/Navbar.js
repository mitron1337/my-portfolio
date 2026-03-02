import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Leaf, X } from 'lucide-react';

const Navbar = () => {
    const { cart, total, removeFromCart, clearCart } = useCart();
    const [isCartOpen, setIsCartOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <div className="logo"><Leaf size={24} color="#2D5A27" /> ECO<span>SHOP</span></div>
                <ul className="nav-links">
                    <li><a href="#catalog">Каталог</a></li>
                    <li><a href="#blog">Блог</a></li>
                    <li className="cart-container" onClick={() => setIsCartOpen(!isCartOpen)}>
                        <ShoppingCart size={20} />
                        <span className="cart-badge">{cart.length}</span>
                    </li>
                </ul>
            </div>

            {isCartOpen && (
                <div className="cart-dropdown">
                    <div className="cart-header">
                        <h3>Корзина</h3>
                        <X size={20} onClick={() => setIsCartOpen(false)} style={{ cursor: 'pointer' }} />
                    </div>
                    <div className="cart-items">
                        {cart.length === 0 ? <p>Пусто :(</p> : cart.map((item, idx) => (
                            <div key={idx} className="cart-item">
                                <span>{item.name}</span>
                                <span>{item.price} сум</span>
                                <button onClick={() => removeFromCart(item.id)}>×</button>
                            </div>
                        ))}
                    </div>
                    {cart.length > 0 && (
                        <div className="cart-footer">
                            <div className="total">Итого: {total} сум</div>
                            <button className="btn btn-primary" onClick={clearCart}>Оформить</button>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
