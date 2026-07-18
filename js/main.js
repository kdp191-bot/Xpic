/**
 * PCvault — Main JavaScript
 */

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
});

// Utility functions
function formatPrice(price) { return '$' + price.toFixed(2); }

function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars += '★';
    else if (i - 0.5 <= rating) stars += '★';
    else stars += '☆';
  }
  return stars;
}

function getCategoryDisplay(category) {
  const names = { ram: 'Memory', ssd: 'Storage', gpu: 'Graphics', motherboard: 'Motherboards', cooling: 'Cooling', psu: 'PSUs' };
  return names[category] || category;
}

function getProductImageColor(id) {
  const colors = ['#1A1A1E', '#0D1117', '#001520', '#121218', '#0A0A0B', '#111827', '#0F172A', '#1E1B2E'];
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function getProductImageSrc(product) { return product.image_url || ''; }

function renderProductCard(product) {
  const badgeClass = product.badge ? product.badge.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '') : '';
  return `
    <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
      <div class="product-card-image" style="background: ${getProductImageColor(product.id)}">
        <img src="${getProductImageSrc(product)}" 
             alt="${product.name}"
             onerror="this.style.display='none'; this.parentNode.innerHTML='<span style=\\'font-size:4rem;\\'>${getCategoryEmoji(product.category)}</span>'"
             loading="lazy">
        ${product.badge ? `<span class="product-badge ${badgeClass}">${product.badge}</span>` : ''}
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${product.categoryDisplay || getCategoryDisplay(product.category)}</div>
        <h3 class="product-card-name">${product.name}</h3>
        <div class="product-card-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="review-count">(${product.reviewCount})</span>
        </div>
      </div>
      <div class="product-card-footer">
        <div class="product-card-price">
          ${formatPrice(product.price)}
          ${product.comparePrice ? `<span class="compare">${formatPrice(product.comparePrice)}</span>` : ''}
        </div>
        <button class="add-to-cart-btn" onclick="event.stopPropagation(); Cart.addItem('${product.id}', 1)" title="Add to cart">
          +
        </button>
      </div>
    </div>
  `;
}

function getCategoryEmoji(category) {
  const emojis = { ram: '💾', ssd: '💽', gpu: '🎮', motherboard: '🔌', cooling: '❄️', psu: '⚡' };
  return emojis[category] || '⚙️';
}

function renderCartItem(item) {
  if (!item.product) return '';
  const p = item.product;
  return `
    <div class="cart-item" data-product-id="${p.id}">
      <div class="cart-item-image" style="background: ${getProductImageColor(p.id)}">
        ${getCategoryEmoji(p.category)}
      </div>
      <div class="cart-item-info">
        <h3>${p.name}</h3>
        <p>${getCategoryDisplay(p.category)}</p>
        <div class="cart-item-price">${formatPrice(p.price)}</div>
      </div>
      <div class="cart-item-controls">
        <div class="quantity-selector">
          <button onclick="Cart.updateQuantity('${p.id}', ${item.quantity - 1}); renderCartPage();">−</button>
          <input type="text" value="${item.quantity}" readonly>
          <button onclick="Cart.updateQuantity('${p.id}', ${item.quantity + 1}); renderCartPage();">+</button>
        </div>
        <button class="cart-item-remove" onclick="Cart.removeItem('${p.id}'); renderCartPage();" title="Remove">✕</button>
      </div>
    </div>
  `;
}

function renderCartPage() {
  const container = document.getElementById('cart-container');
  if (!container) return;
  const items = Cart.getDetailedCart();
  if (items.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet. Browse our components!</p>
        <a href="products.html" class="btn btn-primary">Browse Parts</a>
      </div>
    `;
    return;
  }
  const subtotal = Cart.getSubtotal();
  const shipping = subtotal >= 200 ? 0 : 9.99;
  const total = subtotal + shipping;
  container.innerHTML = `
    <div class="cart-layout">
      <div>
        <div class="cart-items">
          ${items.map(renderCartItem).join('')}
        </div>
      </div>
      <div>
        <div class="cart-summary">
          <h3>Order Summary</h3>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${formatPrice(subtotal)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span>${shipping === 0 ? '<span class="free">FREE</span>' : formatPrice(shipping)}</span>
          </div>
          ${subtotal < 200 ? `<div class="summary-row" style="font-size:0.8rem;color:var(--color-dim-grey);">
            <span>Add ${formatPrice(200 - subtotal)} more for free shipping</span>
          </div>` : ''}
          <div class="summary-row total">
            <span>Total</span>
            <span>${formatPrice(total)}</span>
          </div>
          <a href="checkout.html" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--spacing-md);">
            Proceed to Checkout
          </a>
        </div>
      </div>
    </div>
  `;
}
