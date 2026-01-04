document.addEventListener('DOMContentLoaded', function() {
    // ===== ДАНІ ТОВАРІВ =====
    const productsData = [
        {
            id: 1,
            title: "Басік футболка з принтом",
            category: "t-shirts",
            price: 849,
            oldPrice: 999,
            size: ["S", "M", "L"],
            image: "images/image3.jpg",
            description: "М'яка бавовняна футболка з унікальним принтом.",
            isNew: true,
            isPopular: true,
            rating: 4.8
        },
        {
            id: 2,
            title: "Оверсайз худі Dopamine",
            category: "hoodies",
            price: 1499,
            oldPrice: 1799,
            size: ["M", "L", "XL"],
            image: "images/image4.jpg",
            description: "Зручне оверсайз худі з капюшоном.",
            isNew: true,
            isPopular: true,
            rating: 4.9
        },
        {
            id: 3,
            title: "Карго штани Relax Fit",
            category: "pants",
            price: 1299,
            oldPrice: 1599,
            size: ["XS", "S", "M", "L"],
            image: "images/image5.jpg",
            description: "Стильні карго штани з комфортною посадкою.",
            isNew: false,
            isPopular: true,
            rating: 4.7
        },
        {
            id: 4,
            title: "Кросівки Urban Comfort",
            category: "shoes",
            price: 2299,
            oldPrice: 2599,
            size: ["38", "39", "40", "41", "42"],
            image: "images/image6.jpg",
            description: "Легкі кросівки для міського стилю.",
            isNew: true,
            isPopular: false,
            rating: 4.6
        },
        {
            id: 5,
            title: "Кепка з вишитим лого",
            category: "accessories",
            price: 499,
            oldPrice: null,
            size: ["One Size"],
            image: "images/image7.jpg",
            description: "Бейсболка з якісною вишивкою логотипу.",
            isNew: false,
            isPopular: true,
            rating: 4.5
        },
        {
            id: 6,
            title: "Світшот з набивним рисунком",
            category: "t-shirts",
            price: 1199,
            oldPrice: 1399,
            size: ["S", "M", "L", "XL"],
            image: "images/image8.jpg",
            description: "М'який світшот з яскравим набивним рисунком.",
            isNew: true,
            isPopular: false,
            rating: 4.4
        },
        {
            id: 7,
            title: "Шорти спортивні Active",
            category: "pants",
            price: 899,
            oldPrice: 1099,
            size: ["XS", "S", "M"],
            image: "images/image9.jpg",
            description: "Спортивні шорти для активного відпочинку.",
            isNew: false,
            isPopular: false,
            rating: 4.3
        },
        {
            id: 8,
            title: "Лонгслів Minimalist",
            category: "t-shirts",
            price: 799,
            oldPrice: 949,
            size: ["M", "L", "XL"],
            image: "images/image10.jpg",
            description: "Простий та стильний лонгслів з якісної бавовни.",
            isNew: false,
            isPopular: true,
            rating: 4.7
        }
    ];

    // ===== ГЛОБАЛЬНІ ЗМІННІ =====
    let currentPage = 1;
    const productsPerPage = 8;

    // ===== ЕЛЕМЕНТИ DOM =====
    const productsGrid = document.getElementById('productsGrid');
    const cartButton = document.getElementById('cartButton');
    const cartModal = document.getElementById('cartModal');
    const cartClose = document.getElementById('cartClose');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const pagination = document.getElementById('pagination');

    // ===== ІНІЦІАЛІЗАЦІЯ =====
    renderProducts();
    renderPagination();

    // ===== РЕНДЕР ТОВАРІВ =====
    function renderProducts() {
        // Очищаємо сітку
        productsGrid.innerHTML = '';
        
        // Обчислюємо товари для поточної сторінки
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        
        // БЕРЕМО ТОВАРИ БЕЗ СОРТУВАННЯ
        const productsToShow = productsData.slice(startIndex, endIndex);
        
        // Отримуємо поточний кошик
        const cart = JSON.parse(localStorage.getItem('dopamine-cart')) || [];
        
        // Рендеримо товари
        productsToShow.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            // Форматуємо ціну
            const formattedPrice = product.price.toLocaleString('uk-UA');
            const oldPriceHtml = product.oldPrice 
                ? `<span class="product-price--old">${product.oldPrice.toLocaleString('uk-UA')} ₴</span>` 
                : '';
            
            // Перевіряємо, чи товар в кошику
            const inCart = cart.some(item => item.id === product.id);
            const cartBtnText = inCart ? 'В кошику' : 'В кошик';
            const cartBtnClass = inCart ? 'btn--cart active' : 'btn--cart';
            
            // Створюємо картку товару
            productCard.innerHTML = `
                ${product.isNew ? '<span class="product-card__badge">Новинка</span>' : ''}
                ${product.isPopular ? '<span class="product-card__badge" style="background: #10b981; top: 45px;">Популярне</span>' : ''}
                
                <div class="product-card__image">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                
                <div class="product-card__content">
                    <div class="product-card__category">${getCategoryName(product.category)}</div>
                    <h3 class="product-card__title">${product.title}</h3>
                    <p class="product-card__description">${product.description}</p>
                    
                    <div class="product-card__price">
                        <div>
                            ${oldPriceHtml}
                            <span class="product-price">${formattedPrice} ₴</span>
                        </div>
                        </div>
                    
                    <div class="product-card__actions">
                        <button class="product-card__btn ${cartBtnClass}" data-id="${product.id}">
                            <i class="fas ${inCart ? 'fa-check' : 'fa-shopping-bag'}"></i>
                            ${cartBtnText}
                        </button>
                    </div>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
        
        // Додаємо обробники подій
        attachProductEvents();
    }
    
    function getCategoryName(category) {
        const categories = {
            't-shirts': 'Футболки',
            'hoodies': 'Худі',
            'pants': 'Штани',
            'shoes': 'Взуття',
            'accessories': 'Аксесуари'
        };
        return categories[category] || category;
    }
    
    // ===== ПАГІНАЦІЯ =====
    function renderPagination() {
        const totalPages = Math.ceil(productsData.length / productsPerPage);
        const paginationNumbers = pagination.querySelector('.pagination-numbers');
        const prevBtn = pagination.querySelector('.prev');
        const nextBtn = pagination.querySelector('.next');
        
        // Оновлюємо стан кнопок
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages || totalPages === 0;
        
        // Очищаємо номери сторінок
        paginationNumbers.innerHTML = '';
        
        // Відображаємо номери сторінок
        if (totalPages <= 5) {
            // Показуємо всі сторінки
            for (let i = 1; i <= totalPages; i++) {
                createPageNumber(i, totalPages);
            }
        } else {
            // Складніша логіка для багатьох сторінок
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) createPageNumber(i, totalPages);
                paginationNumbers.innerHTML += '<span>...</span>';
                createPageNumber(totalPages, totalPages);
            } else if (currentPage >= totalPages - 2) {
                createPageNumber(1, totalPages);
                paginationNumbers.innerHTML += '<span>...</span>';
                for (let i = totalPages - 3; i <= totalPages; i++) {
                    createPageNumber(i, totalPages);
                }
            } else {
                createPageNumber(1, totalPages);
                paginationNumbers.innerHTML += '<span>...</span>';
                createPageNumber(currentPage - 1, totalPages);
                createPageNumber(currentPage, totalPages);
                createPageNumber(currentPage + 1, totalPages);
                paginationNumbers.innerHTML += '<span>...</span>';
                createPageNumber(totalPages, totalPages);
            }
        }
        
        // Додаємо обробники подій
        prevBtn.onclick = () => {
            if (currentPage > 1) {
                currentPage--;
                renderProducts();
                renderPagination();
                window.scrollTo({ top: 400, behavior: 'smooth' });
            }
        };
        
        nextBtn.onclick = () => {
            if (currentPage < totalPages) {
                currentPage++;
                renderProducts();
                renderPagination();
                window.scrollTo({ top: 400, behavior: 'smooth' });
            }
        };
    }
    
    function createPageNumber(pageNum, totalPages) {
        const pageElement = document.createElement('span');
        pageElement.className = `pagination-number ${pageNum === currentPage ? 'active' : ''}`;
        pageElement.textContent = pageNum;
        pageElement.onclick = () => {
            if (pageNum !== currentPage) {
                currentPage = pageNum;
                renderProducts();
                renderPagination();
                window.scrollTo({ top: 400, behavior: 'smooth' });
            }
        };
        
        pagination.querySelector('.pagination-numbers').appendChild(pageElement);
    }
    
    // ===== ОБРОБНИКИ ПОДІЙ =====
    function attachProductEvents() {
        // Кнопки "В кошик"
        document.querySelectorAll('.btn--cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const product = productsData.find(p => p.id === productId);
                if (product && window.addToCart) {
                    window.addToCart(product);
                    
                    // Оновлюємо кнопку
                    this.innerHTML = '<i class="fas fa-check"></i> В кошику';
                    this.classList.add('active');
                }
            });
        });
    }
    
    // ===== СПОВІЩЕННЯ =====
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 15px 20px;
            border-radius: var(--radius-sm);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 3000;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    
    // ===== ОСНОВНІ ОБРОБНИКИ ПОДІЙ =====
    
    // Відкриття/закриття кошика
    if (cartButton) {
        cartButton.addEventListener('click', () => {
            // Оновлюємо кошик перед показом
            if (window.renderCart) {
                window.renderCart();
            }
            cartModal.classList.add('active');
        });
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', () => {
            cartModal.classList.remove('active');
        });
    }
    
    // Оформити замовлення
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const cart = JSON.parse(localStorage.getItem('dopamine-cart')) || [];
            if (cart.length === 0) {
                showNotification('Кошик порожній!');
                return;
            }
            
            showNotification('Оформлення замовлення...');
            
            setTimeout(() => {
                alert('Замовлення успішно оформлено!');
                // Очищаємо кошик
                localStorage.setItem('dopamine-cart', '[]');
                // Оновлюємо інтерфейс
                if (window.updateCartCount) window.updateCartCount();
                if (window.renderCart) window.renderCart();
                cartModal.classList.remove('active');
            }, 1000);
        });
    }
    
    // Закриття модальних вікон при кліку поза ними
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Оновлення року в підвалі
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});