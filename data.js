// ══════════════════════════════════════════
//  ZONE Sport — Config & Data
// ══════════════════════════════════════════

const CONFIG = {
  TG_TOKEN:   '8718981124:AAFY0KZ2P-zmfbR5QcNPc6HaRaNZRR5gHw0',
  TG_CHAT_ID: '884158368',
};

const PRODUCTS = [

  // ── FOOTBALL ──────────────────────────────
  {
    id:1, name:'Бутси Pro Elite X', sport:'Футбол',
    price:2499, oldPrice:3200, badge:'sale',
    img:'boots_white.jpg',
    imgs:{ 'Білий':'boots_white.jpg', 'Жовтий':'boots_yellow.jpg', 'Чорний':'boots_black.jpg' },
    desc:'Професійні бутси для твердого покриття. Анатомічна підошва, верх із мікрофібри.',
    sizes:['39','40','41','42','43','44','45'],
    colors:[{name:'Білий',hex:'#f0f0f0'},{name:'Жовтий',hex:'#e8ff00'},{name:'Чорний',hex:'#111111'}],
  },
  {
    id:2, name:"М'яч FIFA Quality Pro", sport:'Футбол',
    price:899, oldPrice:null, badge:'new',
    img:'ball_orange.jpg',
    imgs:{ 'Помаранчевий':'ball_orange.jpg', 'Білий/Синій':'ball_white.png' },
    desc:'Офіційний розмір 5. Термозклеєні панелі, стійкий до вологи.',
    sizes:['Розмір 4','Розмір 5'],
    colors:[{name:'Помаранчевий',hex:'#ff6b00'},{name:'Білий/Синій',hex:'#f0f0f0'}],
  },
  {
    id:3, name:'Воротарські рукавиці GK', sport:'Футбол',
    price:1299, oldPrice:1600, badge:'sale',
    img:'gk_gloves_yellow.webp',
    imgs:{ 'Жовтий':'gk_gloves_yellow.webp', 'Синій':'gk_gloves_blue.webp', 'Чорний':'gk_gloves_black.webp' },
    desc:'Латекс 4мм, захист пальців, манжет на липучці.',
    sizes:['7','8','9','10','11'],
    colors:[{name:'Жовтий',hex:'#ffd700'},{name:'Синій',hex:'#1a6fff'},{name:'Чорний',hex:'#111111'}],
  },
  {
    id:4, name:'Щитки Carbon Pro', sport:'Футбол',
    price:550, oldPrice:null, badge:null,
    img:'shinguards.png',
    imgs:null,
    desc:'Карбонова вставка, легкі, з гетрами-тримачами.',
    sizes:['S','M','L','XL'],
    colors:null,
  },

  // ── MMA / BOXING ──────────────────────────
  {
    id:5, name:'Боксерські рукавиці', sport:'MMA',
    price:1800, oldPrice:null, badge:'new',
    img:'gloves_pink.webp',
    imgs:{ 'Рожевий/Чорний':'gloves_pink.webp', 'Чорний':'gloves_black.jpeg', 'Синій':'gloves_blue.webp' },
    desc:'Venum Dragon — натуральна шкіра, тришарова пінна набивка, широкий манжет.',
    sizes:['8oz','10oz','12oz','14oz','16oz'],
    colors:[{name:'Рожевий/Чорний',hex:'#ff69b4'},{name:'Чорний',hex:'#111111'},{name:'Синій',hex:'#1a6fff'}],
  },
  {
    id:7, name:'Капа подвійна', sport:'MMA',
    price:350, oldPrice:null, badge:null,
    img:'mouthguard_white.webp',
    imgs:{ 'Біла':'mouthguard_white.webp', 'Чорна':'mouthguard_black.webp', 'Червона':'mouthguard_red.webp' },
    desc:'Термопластична, захищає верхній і нижній ряд зубів.',
    sizes:null,
    colors:[{name:'Біла',hex:'#f0f0f0'},{name:'Чорна',hex:'#111111'},{name:'Червона',hex:'#ff2b2b'}],
  },
  {
    id:8, name:'Скакалка швидкісна MMA', sport:'MMA',
    price:480, oldPrice:600, badge:'sale',
    img:'jumprope_black.webp',
    imgs:{ 'Чорна':'jumprope_black.webp', 'Червона':'jumprope_red.webp' },
    desc:'Підшипниковий ротор, сталевий трос у ПВХ, ручки EPP.',
    sizes:['2.8м','3.0м','3.2м'],
    colors:[{name:'Чорна',hex:'#111111'},{name:'Червона',hex:'#ff2b2b'}],
  },

  // ── SNOWBOARD ─────────────────────────────
  {
    id:9, name:'Сноуборд All Mountain 156', sport:'Сноуборд',
    price:8900, oldPrice:null, badge:'new',
    img:'snowboard_black.jpg',
    imgs:{ 'Чорний':'snowboard_black.jpg', 'Білий':'snowboard_white.jpg' },
    desc:"Twin-tip форма, дерев'яний кернель, карбонова арматура. Рівень: mid-advanced.",
    sizes:['148см','152см','156см','159см','162см'],
    colors:[{name:'Чорний',hex:'#111111'},{name:'Білий',hex:'#f0f0f0'}],
  },
  {
    id:10, name:'Кріплення Flow NX2', sport:'Сноуборд',
    price:3200, oldPrice:4100, badge:'sale',
    img:'bindings_black.webp',
    imgs:{ 'Чорне':'bindings_black.webp', 'Сіре':'bindings_grey.webp' },
    desc:'Rear-entry система, хайбек 40°, сумісні з усіма бортами.',
    sizes:['S/M','L/XL'],
    colors:[{name:'Чорне',hex:'#111111'},{name:'Сіре',hex:'#888888'}],
  },
  {
    id:11, name:'Шолом сноубордний', sport:'Сноуборд',
    price:2100, oldPrice:null, badge:null,
    img:'helmet_white.webp',
    imgs:{ 'Білий':'helmet_white.webp', 'Червоний':'helmet_red.webp', 'Чорний':'helmet_black.webp' },
    desc:'In-mold ABS, система вентиляції 12 каналів, BOA-система.',
    sizes:['S (52-54)','M (54-57)','L (57-60)','XL (60-63)'],
    colors:[{name:'Білий',hex:'#f0f0f0'},{name:'Червоний',hex:'#ff2b2b'},{name:'Чорний',hex:'#111111'}],
  },

  // ── FITNESS ───────────────────────────────
  {
    id:12, name:'Гантелі 10кг пара', sport:'Фітнес',
    price:1200, oldPrice:null, badge:null,
    img:'dumbbells.webp',
    imgs:null,
    desc:'Нековзне гумове покриття, хромований стрижень, шестигранна форма.',
    sizes:['5кг','8кг','10кг','12кг','15кг','20кг'],
    colors:null,
  },
  {
    id:13, name:'Килимок для йоги 6мм', sport:'Фітнес',
    price:680, oldPrice:850, badge:'sale',
    img:'yoga_mat_black.webp',
    imgs:{ 'Чорний':'yoga_mat_black.webp', 'Зелений':'yoga_mat_green.webp', 'Фіолетовий':'yoga_mat_purple.webp', 'Синій':'yoga_mat_navy.webp' },
    desc:'NBR піна, розмір 183×61 см, нековзна поверхня з двох сторін.',
    sizes:null,
    colors:[{name:'Чорний',hex:'#111111'},{name:'Зелений',hex:'#4a7c3f'},{name:'Фіолетовий',hex:'#5b2d8e'},{name:'Синій',hex:'#1a3a5c'}],
  },
  {
    id:14, name:'Еспандер набір 5шт', sport:'Фітнес',
    price:450, oldPrice:null, badge:'new',
    img:'resistance_bands.webp',
    imgs:null,
    desc:'Опір 5–40 кг, натуральний латекс, у комплекті сумка і ручки.',
    sizes:null,
    colors:null,
  },
  {
    id:15, name:'Пояс важкоатлетичний', sport:'Фітнес',
    price:890, oldPrice:1100, badge:'sale',
    img:'belt_black.jpg',
    imgs:{ 'Чорний':'belt_black.jpg', 'Коричневий':'belt_brown.webp' },
    desc:'Натуральна шкіра 10 мм, ширина 10 см, подвійна пряжка.',
    sizes:['S (65-75см)','M (75-90см)','L (90-105см)','XL (105-120см)'],
    colors:[{name:'Чорний',hex:'#111111'},{name:'Коричневий',hex:'#8B4513'}],
  },

  // ── TENNIS ────────────────────────────────
  {
    id:16, name:'Ракетка Wilson Pro Staff', sport:'Теніс',
    price:3600, oldPrice:null, badge:'new',
    img:'racket_white.webp',
    imgs:{ 'Біла':'racket_white.webp', 'Чорна':'racket_black.jpg' },
    desc:'Голова 97 sq.in, вага 315 г, баланс 31.5 см. Для досвідчених.',
    sizes:['L2 (4 1/4)','L3 (4 3/8)','L4 (4 1/2)'],
    colors:[{name:'Біла',hex:'#f0f0f0'},{name:'Чорна',hex:'#111111'}],
  },
  {
    id:17, name:"М'ячі Wilson x3", sport:'Теніс',
    price:180, oldPrice:null, badge:null,
    img:'tennis_balls.webp',
    imgs:null,
    desc:'Пресовані, для твердого покриття, ITF схвалені.',
    sizes:null,
    colors:null,
  },

  // ── SWIMMING ──────────────────────────────
  {
    id:18, name:'Окуляри Speedo Futura', sport:'Плавання',
    price:520, oldPrice:null, badge:null,
    img:'goggles_blue.webp',
    imgs:{ 'Блакитні':'goggles_blue.webp', 'Сині':'goggles_navy.webp', 'Чорні':'goggles_black.webp' },
    desc:'UV400 захист, антизапотівання, регульована переніска.',
    sizes:null,
    colors:[{name:'Блакитні',hex:'#87ceeb'},{name:'Сині',hex:'#1a6fff'},{name:'Чорні',hex:'#111111'}],
  },
  {
    id:19, name:'Дошка для плавання', sport:'Плавання',
    price:280, oldPrice:340, badge:'sale',
    img:'kickboard_blue.webp',
    imgs:{ 'Синя':'kickboard_blue.webp', 'Червона':'kickboard_red.webp' },
    desc:'EVA піна, розмір 45×30 см, посилені кути.',
    sizes:null,
    colors:[{name:'Синя',hex:'#1a6fff'},{name:'Червона',hex:'#ff2b2b'}],
  },

  // ── RUNNING ───────────────────────────────
  {
    id:20, name:'Кросівки для бігу AeroX', sport:'Біг',
    price:3400, oldPrice:4200, badge:'sale',
    img:'shoes_white.webp',
    imgs:{ 'Білі':'shoes_white.webp', 'Червоні':'shoes_red.webp', 'Чорні':'shoes_black.webp' },
    desc:'Легкі бігові кросівки з амортизуючою підошвою. Вага 195 г (42р).',
    sizes:['38','39','40','41','42','43','44','45','46'],
    colors:[{name:'Білі',hex:'#f0f0f0'},{name:'Червоні',hex:'#ff2b2b'},{name:'Чорні',hex:'#111111'}],
  },
];

// ══════════════════════════════════════════
//  CART HELPERS
// ══════════════════════════════════════════
function getCart() {
  try { return JSON.parse(localStorage.getItem('zone_cart') || '[]'); }
  catch { return []; }
}
function saveCart(cart) { localStorage.setItem('zone_cart', JSON.stringify(cart)); }

function addToCart(id, selectedSize, selectedColor) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const cart = getCart();
  const key  = `${id}-${selectedSize||''}-${selectedColor||''}`;
  const ex   = cart.find(i => i._key === key);
  let cartImg = product.img;
  if (selectedColor && product.imgs && product.imgs[selectedColor]) {
    cartImg = product.imgs[selectedColor];
  }
  if (ex) ex.qty++;
  else cart.push({ ...product, qty:1, selectedSize:selectedSize||null, selectedColor:selectedColor||null, _key:key, cartImg });
  saveCart(cart);
  updateCartBadge();
  showToast(`✅ ${product.name} — додано в кошик`);
}
function removeFromCart(key) { saveCart(getCart().filter(i => i._key !== key)); updateCartBadge(); }
function clearCart()  { saveCart([]); updateCartBadge(); }
function cartTotal()  { return getCart().reduce((s,i) => s + i.price * i.qty, 0); }
function cartCount()  { return getCart().reduce((s,i) => s + i.qty, 0); }
function updateCartBadge() {
  document.querySelectorAll('.cart-badge').forEach(el => el.textContent = cartCount());
}

// ══════════════════════════════════════════
//  PRODUCT CARD HTML
// ══════════════════════════════════════════
function productCardHTML(p) {
  const colorsHTML = p.colors ? `
    <div class="pc-row"><span class="pc-label">Колір:</span>
      <div class="pc-colors">
        ${p.colors.map((c,i) => `
          <span class="pc-color ${i===0?'active':''}"
            style="background:${c.hex};${c.hex==='#f0f0f0'?'border:1px solid #ccc;':''}"
            title="${c.name}" data-color="${c.name}"
            onclick="selectColor(this,${p.id})"></span>`).join('')}
      </div>
    </div>` : '';

  const sizesHTML = p.sizes ? `
    <div class="pc-row pc-sizes-row"><span class="pc-label">Розмір:</span>
      <div class="pc-sizes">
        ${p.sizes.map((s,i) => `
          <button class="pc-size ${i===0?'active':''}" data-size="${s}" onclick="selectSize(this)">${s}</button>
        `).join('')}
      </div>
    </div>` : '';

  return `
  <div class="product-card" data-id="${p.id}">
    <div class="product-img">
      ${p.badge ? `<div class="product-badge ${p.badge}">${p.badge==='new'?'NEW':'SALE'}</div>` : ''}
      <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.parentElement.style.background='#f5f5f5'">
    </div>
    <div class="product-body">
      <div class="product-sport">${p.sport}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      ${colorsHTML}
      ${sizesHTML}
      <div class="product-price">
        <span class="new-price">${p.price.toLocaleString()} ₴</span>
        ${p.oldPrice ? `<span class="old">${p.oldPrice.toLocaleString()} ₴</span>` : ''}
      </div>
      <div class="product-actions">
        <button class="btn-add" onclick="handleAddToCart(${p.id}, this)">В кошик</button>
        <button class="btn-wish">♡</button>
      </div>
    </div>
  </div>`;
}

function selectColor(el, productId) {
  el.closest('.pc-colors').querySelectorAll('.pc-color').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  const colorName = el.dataset.color;
  const product   = PRODUCTS.find(p => p.id === productId);
  if (product && product.imgs && product.imgs[colorName]) {
    const img = el.closest('.product-card').querySelector('.product-img img');
    if (img) img.src = product.imgs[colorName];
  }
}
function selectSize(el) {
  el.closest('.pc-sizes').querySelectorAll('.pc-size').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
}
function handleAddToCart(id, btn) {
  const card    = btn.closest('.product-card');
  const sizeEl  = card.querySelector('.pc-size.active');
  const colorEl = card.querySelector('.pc-color.active');
  const product = PRODUCTS.find(p => p.id === id);
  if (product.sizes && !sizeEl) { showToast('⚠️ Оберіть розмір!'); return; }
  addToCart(id, sizeEl ? sizeEl.dataset.size : null, colorEl ? colorEl.dataset.color : null);
}

// ══════════════════════════════════════════
//  TELEGRAM
// ══════════════════════════════════════════
async function sendTelegramOrder(order) {
  const items = order.cart.map(i => {
    const extra = [i.selectedSize && `Розмір: ${i.selectedSize}`, i.selectedColor && `Колір: ${i.selectedColor}`].filter(Boolean).join(', ');
    return `  • ${i.name} × ${i.qty}${extra ? ` (${extra})` : ''} = ${(i.price * i.qty).toLocaleString()} ₴`;
  }).join('\n');
  const msg =
    `🛒 *НОВЕ ЗАМОВЛЕННЯ — ZONE Sport*\n\n` +
    `👤 ${order.name}\n📞 ${order.phone}\n📍 ${order.city}\n` +
    `📦 ${order.delivery || 'не вказано'}\n💬 ${order.comment || 'немає'}\n\n` +
    `🛍 *Товари:*\n${items}\n\n💰 *Сума: ${order.total.toLocaleString()} ₴*`;
  const res = await fetch(`https://api.telegram.org/bot${CONFIG.TG_TOKEN}/sendMessage`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ chat_id: CONFIG.TG_CHAT_ID, text: msg, parse_mode:'Markdown' })
  });
  return res.json();
}

// ══════════════════════════════════════════
//  TOAST
// ══════════════════════════════════════════
function showToast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 2800);
}

document.addEventListener('DOMContentLoaded', () => { updateCartBadge(); });
