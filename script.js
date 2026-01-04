document.addEventListener('DOMContentLoaded', function() {
    // ===== МОБІЛЬНЕ МЕНЮ =====
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Зміна іконки кнопки
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Закриття меню при кліку на посилання
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (navToggle.querySelector('i').classList.contains('fa-times')) {
                    navToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
                }
            });
        });
    }

    // ===== ПЛАВНА ПРОКРУТКА ДЛЯ ВНУТРІШНІХ ПОСИЛАНЬ =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ігноруємо посилання тільки на "#"
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== КОШИК =====
    const cartButton = document.getElementById('cartButton');
    const cartModal = document.getElementById('cartModal');
    const cartClose = document.getElementById('cartClose');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    // Завантажуємо кошик з localStorage
    let cart = JSON.parse(localStorage.getItem('dopamine-cart')) || [];
    updateCartCount();
    renderCart();

    // Відкриття/закриття кошика
    if (cartButton) {
        cartButton.addEventListener('click', function() {
            renderCart();
            cartModal.classList.add('active');
        });
    }

    if (cartClose) {
        cartClose.addEventListener('click', function() {
            cartModal.classList.remove('active');
        });
    }

    // Закриття кошика при кліку поза ним
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });

    // Функція оновлення лічильника кошика
    function updateCartCount() {
        if (cartCount) {
            const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
            cartCount.textContent = totalItems;
        }
    }

    // Функція відображення кошика
    function renderCart() {
        if (!cartItems) return;
        
        // Очищаємо кошик
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartTotal.textContent = '0 ₴';
            return;
        }
        
        cartEmpty.style.display = 'none';
        
        // Додаємо товари
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item__image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item__info">
                    <h4 class="cart-item__title">${item.title}</h4>
                    <p class="cart-item__details">Розмір: ${item.selectedSize || 'M'}</p>
                    <div class="cart-item__controls">
                        <div class="cart-item__quantity">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <div class="cart-item__price">${itemTotal.toLocaleString('uk-UA')} ₴</div>
                        <button class="cart-item__remove" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Оновлюємо загальну суму
        cartTotal.textContent = `${total.toLocaleString('uk-UA')} ₴`;
        
        // Додаємо обробники подій для кнопок в кошику
        attachCartEvents();
    }

    // Функція додавання обробників подій для кошика
    function attachCartEvents() {
        // Кнопки зміни кількості
        document.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                updateQuantity(productId, -1);
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                updateQuantity(productId, 1);
            });
        });
        
        // Кнопки видалення
        document.querySelectorAll('.cart-item__remove').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }

    // Функція зміни кількості товару
    function updateQuantity(productId, change) {
        const item = cart.find(item => item.id === productId);
        if (!item) return;
        
        item.quantity += change;
        
        if (item.quantity < 1) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartCount();
            renderCart();
        }
    }

    // Функція видалення товару з кошика
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartCount();
        renderCart();
    }

    // Функція збереження кошика
    function saveCart() {
        localStorage.setItem('dopamine-cart', JSON.stringify(cart));
    }

    // Оформити замовлення
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showNotification('Кошик порожній!');
                return;
            }
            
            showNotification('Оформлення замовлення...');
            
            // Тут можна додати логіку оформлення замовлення
            setTimeout(() => {
                alert('Замовлення успішно оформлено! Сума: ' + cartTotal.textContent);
                cart = [];
                saveCart();
                updateCartCount();
                renderCart();
                cartModal.classList.remove('active');
            }, 1000);
        });
    }

    // ===== ПРОСТА ВАЛІДАЦІЯ ФОРМИ КОНТАКТІВ =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                showNotification('Будь ласка, заповніть усі обов\'язкові поля.');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Будь ласка, введіть дійсну адресу електронної пошти.');
                return;
            }
            
            showNotification('Дякуємо за ваше повідомлення! Ми зв\'яжемося з вами найближчим часом.');
            contactForm.reset();
        });
    }
    
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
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

    // ===== ОНОВЛЕННЯ РОКУ У ПІДВАЛІ =====
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ===== ГЛОБАЛЬНІ ФУНКЦІЇ ДЛЯ КАТАЛОГУ =====
    // Ці функції будуть використовуватися в catalog.js
    window.addToCart = function(product) {
        // Перевіряємо, чи товар вже в кошику
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            // Якщо товар вже в кошику, збільшуємо кількість
            existingItem.quantity += 1;
        } else {
            // Додаємо новий товар
            cart.push({
                ...product,
                quantity: 1,
                selectedSize: product.size?.[0] || 'M'
            });
        }
        
        // Зберігаємо кошик
        saveCart();
        
        // Оновлюємо інтерфейс
        updateCartCount();
        
        // Показуємо сповіщення
        showNotification('Товар додано до кошика!');
        
        // Оновлюємо кошик, якщо він відкритий
        if (cartModal.classList.contains('active')) {
            renderCart();
        }
    };

    window.removeFromCart = removeFromCart;
    window.updateCartCount = updateCartCount;
    window.renderCart = renderCart;
});