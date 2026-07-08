// --- storage & helpers ---
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  } catch {
    return [];
  }
}

function setCart(c) {
  localStorage.setItem('cart', JSON.stringify(sanitizeCart(c)));
  updateCartCount();
}

function rm(n) {
  n = Number(n);
  return 'RM ' + (Number.isFinite(n) ? n.toFixed(2) : '0.00');
}

function updateCartCount() {
  const b = document.getElementById('cart-count');
  if (b) b.textContent = getCart().length;
}

// normalize & remove bad entries
function sanitizeCart(cart) {
  return (cart || [])
    .filter(
      (it) =>
        it &&
        typeof it.title === 'string' &&
        it.title.trim() &&
        Number.isFinite(+it.price)
    )
    .map((it) => ({
      id: it.id || `${(it.title || 'item').trim()}|${it.category || ''}`,
      title: it.title.trim(),
      price: +it.price,
      qty: Math.max(1, parseInt(it.qty, 10) || 1),
      image: it.image || '',
      category: it.category || ''
    }));
}

// --- elements ---
const list = document.getElementById('cart-items');
const empty = document.getElementById('empty');
const sItems = document.getElementById('sum-items');
const sSub = document.getElementById('sum-sub');
const sShip = document.getElementById('sum-ship');
const sTotal = document.getElementById('sum-total');

let discount = 0; // 0, 0.1, 0.2

function totals(cart) {
  cart = sanitizeCart(cart);
  const items = cart.reduce((n, i) => n + (i.qty || 0), 0);
  let sub = cart.reduce((t, i) => t + i.price * i.qty, 0);
  if (discount > 0) sub *= 1 - discount;
  const ship = sub === 0 ? 0 : sub >= 300 ? 0 : 15;
  return { items, sub, ship, total: sub + ship };
}

function rowHTML(it) {
  const line = it.price * it.qty;
  return `
    <div class="item" data-id="${it.id}">
      <img src="${it.image || ''}" alt="">
      <div>
        <h4>${it.title}</h4>
        <div class="meta">${it.category ? `Category: ${it.category}` : ''}</div>
        <div class="qty">
          <button data-a="dec">-</button>
          <input value="${it.qty}" inputmode="numeric"/>
          <button data-a="inc">+</button>
        </div>
      </div>
      <div class="pricecol">
        <div>Unit: <span class="rm">${rm(it.price)}</span></div>
        <div>Line: <span class="rm">${rm(line)}</span></div>
        <button class="remove" data-a="rm">Remove</button>
      </div>
    </div>
  `;
}

function render() {
  const cart = sanitizeCart(getCart());
  localStorage.setItem('cart', JSON.stringify(cart));

  list.innerHTML = cart.map(rowHTML).join('');
  empty.hidden = cart.length > 0;

  const t = totals(cart);
  sItems.textContent = t.items;
  sSub.textContent = rm(t.sub);
  sShip.textContent = rm(t.ship);
  sTotal.textContent = rm(t.total);
  updateCartCount();
}

// qty / remove (event delegation)
list.addEventListener('click', (e) => {
  const a = e.target.dataset.a;
  if (!a) return;
  const box = e.target.closest('.item');
  if (!box) return;
  const id = box.dataset.id;
  const cart = sanitizeCart(getCart());
  const it = cart.find((x) => x.id === id);
  if (!it) return;

  if (a === 'inc') it.qty++;
  if (a === 'dec') it.qty = Math.max(1, it.qty - 1);
  if (a === 'rm') cart.splice(cart.indexOf(it), 1);

  setCart(cart);
  render();
});

list.addEventListener('change', (e) => {
  const input = e.target;
  if (input.tagName !== 'INPUT') return;
  const box = input.closest('.item');
  if (!box) return;
  const cart = sanitizeCart(getCart());
  const it = cart.find((x) => x.id === box.dataset.id);
  if (!it) return;

  const q = parseInt(input.value, 10);
  it.qty = Number.isFinite(q) && q > 0 ? q : 1;

  setCart(cart);
  render();
});

// coupon
document.getElementById('apply').addEventListener('click', () => {
  const code = (document.getElementById('coupon').value || '')
    .trim()
    .toUpperCase();
  discount = { SAVE10: 0.1, SAVE20: 0.2 }[code] || 0;
  render();
  alert(discount ? `Applied ${Math.round(discount * 100)}% off` : 'Invalid coupon');
});

// checkout
document.getElementById('checkout').addEventListener('click', () => {
  const cart = sanitizeCart(getCart());
  if (!cart.length) return alert('Your cart is empty.');
  alert('Demo checkout — integrate payment later.');

  localStorage.removeItem('cart');
  render();
});

// init
render();
