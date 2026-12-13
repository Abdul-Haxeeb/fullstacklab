const productForm = document.getElementById('productForm');
const cartPanel = document.getElementById('cartOffcanvas');
const checkout = document.getElementById('checkout');

function money(amount) {
  return 'Rs. ' + amount.toLocaleString('en-PK', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 });
}

function showProduct(product) {
  const template = document.getElementById('productTemplate');
  const card = template.content.firstElementChild.cloneNode(true);
  const image = card.querySelector('img');
  image.alt = product.name;
  if (product.image) image.src = product.image;
  card.querySelector('.product-badge').textContent = product.category;
  card.querySelector('h3').textContent = product.name;
  card.querySelector('.price').textContent = money(product.price);
  card.querySelector('p').textContent = product.description;
  card.querySelector('.review-count').textContent = '(' + product.reviews + ' reviews)';

  for (let i = 0; i < product.rating; i++) {
    const star = document.createElement('i');
    star.className = i + 1 <= product.rating ? 'bi bi-star-fill' : 'bi bi-star-half';
    card.querySelector('.star-rating').append(star);
  }

  card.querySelector('button').onclick = async () => {
    try {
      await api('/cart', 'POST', { productName: product.name, quantity: 1 });
      await loadCart();
      bootstrap.Offcanvas.getOrCreateInstance(cartPanel).show();
    } catch (error) {
      alert(error.message);
    }
  };

  const sections = {
    'Chains': 'chains',
    'Hand Chains': 'chains',
    'Rings': 'rings',
    'Bracelets': 'rings',
    'Grooming': 'grooming',
  };
  document.getElementById(sections[product.category]).append(card);
  return card;
}

productForm.onsubmit = async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(productForm));
  try {
    const result = await api('/products', 'POST', data);
    const card = showProduct(result.product);
    productForm.reset();
    const modal = document.getElementById('addProductModal');
    modal.addEventListener('hidden.bs.modal', () => {
      card.scrollIntoView({ block: 'center', inline: 'end' });
    }, { once: true });
    bootstrap.Modal.getInstance(modal).hide();
  } catch (error) {
    alert(error.message);
  }
};

async function loadCart() {
  const cart = await api('/cart');
  const list = document.getElementById('cartItems');
  const template = document.getElementById('cartTemplate');
  list.textContent = cart.items.length ? '' : 'Your cart is empty.';
  let count = 0;

  for (const item of cart.items) {
    count += item.quantity;
    const row = template.content.firstElementChild.cloneNode(true);
    if (item.image) row.querySelector('img').src = item.image;
    row.querySelector('h6').textContent = item.productName;
    row.querySelector('span').textContent = money(item.price) + ' × ' + item.quantity;
    row.querySelector('button').onclick = async () => {
      try {
        await api('/cart/' + item.id, 'DELETE');
        await loadCart();
      } catch (error) {
        alert(error.message);
      }
    };
    list.append(row);
  }

  document.querySelector('.cart-count-badge').textContent = count;
  document.getElementById('subtotal').textContent = money(cart.total);
  checkout.disabled = count === 0;
}

checkout.onclick = () => alert('Demo checkout only. No order has been placed.');

async function loadStore() {
  try {
    await loadCart();
    const products = await api('/products');
    products.forEach(showProduct);
  } catch (error) {
    alert(error.message);
  }
}

loadStore();
