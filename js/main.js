// Carrinho simples e menu mobile para JC Comercial

const el = id => document.getElementById(id);

let cart = JSON.parse(localStorage.getItem('jc_cart') || '[]');

function updateCartUI() {
  const count = cart.reduce((s, i) => s + (i.qty || 1), 0);
  if (el('cartCount')) el('cartCount').textContent = count;
}

function updateWhatsappLink() {
  const btn = el('finalizarCompra');
  if (!btn) return;
  if (!cart.length) {
    btn.href = "#";
    btn.classList.add('opacity-50', 'pointer-events-none');
    return;
  }
  btn.classList.remove('opacity-50', 'pointer-events-none');
  let msg = "Olá! Gostaria de finalizar a compra dos seguintes produtos:%0A";
  cart.forEach(item => {
    msg += `• ${item.nome} (Qtd: ${item.qty}) - ${item.preco.toLocaleString()} kz%0A`;
  });
  const total = cart.reduce((sum, item) => sum + item.preco * item.qty, 0);
  msg += `Total: ${total.toLocaleString()} kz`;
  btn.href = "https://wa.me/244972377817?text=" + msg;
}

function renderCart() {
  const cartItems = el('cartItems');
  const cartTotal = el('cartTotal');
  if (!cartItems || !cartTotal) return;
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="text-slate-500 text-center">Carrinho vazio.</div>';
    cartTotal.textContent = '0 kz';
    updateWhatsappLink();
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="flex justify-between items-center border-b pb-2">
      <div>
        <div class="font-semibold">${item.nome}</div>
        <div class="text-xs text-slate-500">Qtd: ${item.qty}</div>
      </div>
      <div class="font-bold">${(item.preco * item.qty).toLocaleString()} kz</div>
    </div>
  `).join('');
  const total = cart.reduce((sum, item) => sum + item.preco * item.qty, 0);
  cartTotal.textContent = total.toLocaleString() + ' kz';
  updateWhatsappLink();
}

function addToCart(produto) {
  let item = cart.find(i => i.id === produto.id);
  if (item) item.qty += 1;
  else cart.push({ ...produto, qty: 1 });
  localStorage.setItem('jc_cart', JSON.stringify(cart));
  updateCartUI();
  renderCart();
}

function clearCart() {
  cart = [];
  localStorage.removeItem('jc_cart');
  updateCartUI();
  renderCart();
}

function toggleCart() {
  const panel = el('cartPanel');
  if (!panel) return;
  panel.classList.toggle('translate-x-full');
  panel.setAttribute('aria-hidden', panel.classList.contains('translate-x-full') ? 'true' : 'false');
  renderCart();
}

window.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  setupMenu();
  renderCart();

  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function () {
      const produto = {
        id: this.dataset.id,
        nome: this.dataset.nome,
        preco: Number(this.dataset.preco),
        qty: 1
      };
      addToCart(produto);
      toggleCart();
    });
  });

  // Botão do carrinho abre o painel
  const cartBtn = el('cartBtn');
  if (cartBtn) cartBtn.addEventListener('click', toggleCart);
});
// ...existing code...
function setupMenu() {
  const menuBtn = el('menuBtn');
  const mobileMenu = el('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', !mobileMenu.classList.contains('hidden'));
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
  // Adiciona deslizamento suave para links do menu desktop
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}