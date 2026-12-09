// Корзина и избранное VIOÉ
(() => {
  'use strict';

  const CART_KEY = 'vioe-cart-v1';
  const FAVORITES_KEY = 'vioe-favorites-v1';

  const getProducts = () => Array.isArray(window.products) ? window.products : [];

  function read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value == null ? fallback : value;
    } catch (error) {
      console.warn('VIOÉ: не удалось прочитать сохранённые данные.', error);
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('VIOÉ: не удалось сохранить данные корзины.', error);
      showNotice('Не удалось сохранить корзину. Проверь настройки браузера.');
      return false;
    }
  }

  function getCart() {
    const value = read(CART_KEY, []);
    return Array.isArray(value)
      ? value.filter(row => row && Number.isFinite(Number(row.id)) && Number.isFinite(Number(row.qty)) && Number(row.qty) > 0)
          .map(row => ({ id: Number(row.id), qty: Math.max(1, Math.min(10, Math.floor(Number(row.qty)))) }))
      : [];
  }

  function getFavorites() {
    const value = read(FAVORITES_KEY, []);
    return Array.isArray(value) ? value.map(Number).filter(Number.isFinite) : [];
  }

  function findProduct(id) {
    return getProducts().find(product => Number(product.id) === Number(id));
  }

  function showNotice(message) {
    const status = document.querySelector('[data-global-status]');
    if (status) status.textContent = message;
  }

  function updateBadges() {
    const total = getCart().reduce((sum, row) => sum + row.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach(element => {
      element.textContent = String(total);
    });
  }

  function add(id) {
    const product = findProduct(id);
    if (!product) {
      showNotice('Не удалось найти этот товар. Обнови страницу и попробуй ещё раз.');
      return;
    }
    if (!product.isAvailable) {
      showNotice('К сожалению, этого товара сейчас нет в наличии.');
      return;
    }

    const cart = getCart();
    const existing = cart.find(row => row.id === Number(product.id));
    if (existing) existing.qty = Math.min(10, existing.qty + 1);
    else cart.push({ id: Number(product.id), qty: 1 });

    if (!write(CART_KEY, cart)) return;
    updateBadges();
    renderCart();
    showNotice('Товар «' + product.title + '» добавлен в корзину.');
  }

  function remove(id) {
    const next = getCart().filter(row => row.id !== Number(id));
    if (write(CART_KEY, next)) renderCart();
  }

  function setQty(id, qty) {
    const cart = getCart();
    const row = cart.find(item => item.id === Number(id));
    if (!row) return;
    row.qty = Math.max(1, Math.min(10, Math.floor(Number(qty) || 1)));
    if (write(CART_KEY, cart)) renderCart();
  }

  function toggleFavorite(id) {
    const favorites = getFavorites();
    const numericId = Number(id);
    const next = favorites.includes(numericId)
      ? favorites.filter(item => item !== numericId)
      : [...favorites, numericId];

    if (!write(FAVORITES_KEY, next)) return;

    document.querySelectorAll('[data-favorite="' + numericId + '"]').forEach(button => {
      const active = next.includes(numericId);
      button.setAttribute('aria-pressed', String(active));
      button.textContent = active ? '♥' : '♡';
    });
    showNotice('Избранное обновлено.');
  }

  function renderCart() {
    const root = document.querySelector('[data-cart-page]');
    updateBadges();
    if (!root) return;

    const list = root.querySelector('[data-cart-list]');
    const empty = root.querySelector('[data-cart-empty]');
    const summary = root.querySelector('[data-cart-summary]');
    if (!list || !empty || !summary) return;

    const rows = getCart();
    list.replaceChildren();

    rows.forEach(row => {
      const product = findProduct(row.id);
      if (!product) return;

      const item = document.createElement('article');
      item.className = 'cart-item';

      const thumb = document.createElement('div');
      thumb.className = 'cart-thumb';
      thumb.setAttribute('aria-hidden', 'true');
      if (['jacket', 'hoodie', 'backpack'].includes(product.image)) {
        thumb.style.backgroundImage = 'url("https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/' + product.image + '-md.webp")';
      } else {
        thumb.style.backgroundImage = 'url("https://raw.githubusercontent.com/Violetta11383829/kr3-responsive-shop/main/images/vioe-products.webp")';
        thumb.style.backgroundSize = '500% 300%';
        thumb.style.backgroundPosition = product.position;
      }

      const info = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = product.title;

      const price = document.createElement('p');
      price.textContent = Number(product.price).toLocaleString('ru-RU') + ' руб. за шт.';

      const actions = document.createElement('div');
      actions.className = 'cart-item__actions';

      const label = document.createElement('label');
      label.textContent = 'Кол-во ';
      const quantity = document.createElement('input');
      quantity.type = 'number';
      quantity.min = '1';
      quantity.max = '10';
      quantity.value = String(row.qty);
      quantity.setAttribute('aria-label', 'Количество: ' + product.title);
      quantity.dataset.qty = String(product.id);
      label.append(quantity);

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'button button--secondary';
      deleteButton.textContent = 'Удалить';
      deleteButton.dataset.remove = String(product.id);

      actions.append(label, deleteButton);
      info.append(title, price, actions);
      item.append(thumb, info);
      list.append(item);
    });

    const validRows = rows.filter(row => findProduct(row.id));
    empty.hidden = validRows.length > 0;
    summary.hidden = validRows.length === 0;

    const subtotal = validRows.reduce((sum, row) => {
      return sum + Number(findProduct(row.id).price) * row.qty;
    }, 0);
    const discount = read('vioe-promo', '') === 'VIOE10' ? Math.round(subtotal * 0.1) : 0;

    const subtotalElement = summary.querySelector('[data-subtotal]');
    const discountElement = summary.querySelector('[data-discount]');
    const totalElement = summary.querySelector('[data-total]');

    if (subtotalElement) subtotalElement.textContent = subtotal.toLocaleString('ru-RU') + ' руб.';
    if (discountElement) discountElement.textContent = '−' + discount.toLocaleString('ru-RU') + ' руб.';
    if (totalElement) totalElement.textContent = (subtotal - discount).toLocaleString('ru-RU') + ' руб.';
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!target) return;

    const addButton = target.closest('[data-add-cart]');
    if (addButton) {
      event.preventDefault();
      add(addButton.dataset.addCart);
      return;
    }

    const removeButton = target.closest('[data-remove]');
    if (removeButton) {
      remove(removeButton.dataset.remove);
      return;
    }

    const favoriteButton = target.closest('[data-favorite]');
    if (favoriteButton) {
      toggleFavorite(favoriteButton.dataset.favorite);
      return;
    }

    if (target.closest('[data-clear-cart]')) {
      if (write(CART_KEY, [])) renderCart();
      return;
    }

    if (target.closest('[data-apply-promo]')) {
      const input = document.querySelector('[data-promo-input]');
      const status = document.querySelector('[data-promo-status]');
      if (input && input.value.trim().toUpperCase() === 'VIOE10') {
        localStorage.setItem('vioe-promo', 'VIOE10');
        if (status) status.textContent = 'Промокод применён: скидка 10%.';
      } else {
        localStorage.removeItem('vioe-promo');
        if (status) status.textContent = 'Промокод не найден.';
      }
      renderCart();
    }
  });

  document.addEventListener('change', event => {
    if (event.target instanceof Element && event.target.matches('[data-qty]')) {
      setQty(event.target.dataset.qty, event.target.value);
    }
  });

  window.VioeStore = {
    add,
    getCart,
    getFavorites,
    isFavorite: id => getFavorites().includes(Number(id)),
    updateBadges,
    renderCart,
    showNotice
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCart, { once: true });
  } else {
    renderCart();
  }
})();