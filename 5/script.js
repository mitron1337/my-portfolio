document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Классическое Пальто', price: 1200000, category: 'men', img: 'https://images.unsplash.com/photo-1591047139829-bd91ad05b5b8?auto=format&fit=crop&w=500&q=80' },
        { id: 2, name: 'Льняное Платье', price: 850000, category: 'women', img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80' },
        { id: 3, name: 'Кожаная Сумка', price: 500000, category: 'accessories', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80' },
        { id: 4, name: 'Белая Рубашка', price: 350000, category: 'men', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80' },
        { id: 5, name: 'Шелковый Топ', price: 420000, category: 'women', img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80' },
        { id: 6, name: 'Шерстяной Шарф', price: 150000, category: 'accessories', img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=500&q=80' }
    ];

    let cart = [];
    const grid = document.getElementById('catalog-grid');
    const filterItems = document.querySelectorAll('.filter-list li');
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const productModal = document.getElementById('product-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('total-price');
    const cartCountEl = document.getElementById('cart-count');

    // Отрисовка каталога
    function renderCatalog(filter = 'all') {
        grid.innerHTML = '';
        const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img"><img src="${p.img}" alt="${p.name}"></div>
                <div class="product-info">
                    <h4>${p.name}</h4>
                    <p class="price">${p.price.toLocaleString()} сум</p>
                </div>
            `;
            card.onclick = () => openProductView(p);
            grid.appendChild(card);
        });
    }

    // Просмотр товара
    function openProductView(product) {
        document.getElementById('view-img').src = product.img;
        document.getElementById('view-title').innerText = product.name;
        document.getElementById('view-price').innerText = product.price.toLocaleString() + ' сум';
        document.getElementById('add-to-cart-btn').onclick = () => {
            addToCart(product);
            closeModals();
        };
        productModal.style.display = 'flex';
    }

    // Корзина
    function addToCart(product) {
        cart.push(product);
        updateCartUI();
    }

    function updateCartUI() {
        cartCountEl.innerText = cart.length;
        cartItemsContainer.innerHTML = '';
        let total = 0;
        cart.forEach((item, index) => {
            total += item.price;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.style.marginBottom = '15px';
            div.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span>${item.name}</span>
                    <span>${item.price.toLocaleString()} сум</span>
                    <button onclick="removeFromCart(${index})" style="background:none; border:none; cursor:pointer; color:red;">Удалить</button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });
        totalPriceEl.innerText = total.toLocaleString();
    }

    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    // События
    filterItems.forEach(li => {
        li.onclick = () => {
            filterItems.forEach(i => i.classList.remove('active'));
            li.classList.add('active');
            renderCatalog(li.dataset.category);
        };
    });

    cartBtn.onclick = () => cartModal.style.display = 'flex';

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.onclick = closeModals;
    });

    function closeModals() {
        cartModal.style.display = 'none';
        productModal.style.display = 'none';
    }

    window.onclick = (e) => {
        if (e.target.classList.contains('modal')) closeModals();
    };

    renderCatalog();

    // Burger Logic
    const burger = document.querySelector('.burger');
    const navMenu = document.querySelector('.nav__list');
    if (burger) {
        burger.onclick = () => {
            navMenu.classList.toggle('active');
            burger.classList.toggle('active');
        };
    }
});
