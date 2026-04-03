/* ============================
   EMILIO BEAUFORT — DASHBOARD JS
   Pure Canvas charts, no external deps
============================= */

/* ---- DATA ---- */
const PRODUCTS = [
  { id: 1, name: 'Signature Weft',    texture: 'Silk Straight · Body Wave', type: 'Weft',      skus: 48, stock: 'in',  revenue: '₹2.8L', initials: 'SW' },
  { id: 2, name: 'Tape-In Extensions',texture: 'Body Wave · Natural',       type: 'Adhesive',  skus: 35, stock: 'in',  revenue: '₹1.9L', initials: 'TE' },
  { id: 3, name: 'K-Tip Keratin Bond',texture: 'Silk Straight',             type: 'Keratin',   skus: 42, stock: 'low', revenue: '₹2.1L', initials: 'KK' },
  { id: 4, name: 'U-Tip Pre-Bonded',  texture: 'Natural Wave',              type: 'Pre-Bond',  skus: 28, stock: 'in',  revenue: '₹1.5L', initials: 'UP' },
  { id: 5, name: 'Halo Crown',        texture: 'Wavy · Silky',              type: 'Halo',      skus: 18, stock: 'out', revenue: '₹0.6L', initials: 'HC' },
  { id: 6, name: 'Clip-In Luxe Set',  texture: 'Straight · Body Wave',      type: 'Clip-In',   skus: 60, stock: 'in',  revenue: '₹3.1L', initials: 'CL' },
];

const ORDERS = [
  { id: 'EB-2026-0412', customer: 'Ananya Mehta',   product: 'Signature Weft',    amount: '₹8,400',  date: '02 Apr 2026', status: 'delivered' },
  { id: 'EB-2026-0411', customer: 'Riya Kapoor',    product: 'K-Tip Keratin Bond', amount: '₹12,200', date: '01 Apr 2026', status: 'shipped' },
  { id: 'EB-2026-0410', customer: 'Priya Sharma',   product: 'Tape-In Extensions', amount: '₹6,900',  date: '01 Apr 2026', status: 'delivered' },
  { id: 'EB-2026-0409', customer: 'Meera Joshi',    product: 'Clip-In Luxe Set',  amount: '₹9,800',  date: '31 Mar 2026', status: 'processing' },
  { id: 'EB-2026-0408', customer: 'Divya Nair',     product: 'Halo Crown',         amount: '₹5,500',  date: '30 Mar 2026', status: 'shipped' },
  { id: 'EB-2026-0407', customer: 'Sneha Verma',    product: 'U-Tip Pre-Bonded',   amount: '₹7,200',  date: '29 Mar 2026', status: 'delivered' },
];

const REVENUE_DATA = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  values: [3.8, 5.1, 6.4, 8.4, 4.2, 3.6] // Apr is current, May/Jun projected
};

const MIX_DATA = [
  { label: 'Clip-In Luxe Set',    pct: 27, color: '#0A2EFF' },
  { label: 'Signature Weft',      pct: 24, color: '#4F6BFF' },
  { label: 'K-Tip Keratin Bond',  pct: 18, color: '#8FA3FF' },
  { label: 'Tape-In Extensions',  pct: 16, color: '#C7D0FF' },
  { label: 'U-Tip Pre-Bonded',    pct: 13, color: '#E2E6FF' },
  { label: 'Halo Crown',          pct: 2,  color: '#F0F2FF' },
];

/* ---- DATE ---- */
const todayDate = document.getElementById('today-date');
if (todayDate) {
  const now = new Date();
  todayDate.textContent = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

/* ---- COUNTER ANIMATION ---- */
function animateCounter(el, target, duration = 1200) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.round(start);
    if (start >= target) clearInterval(timer);
  }, 16);
}

document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseInt(el.dataset.count);
  setTimeout(() => animateCounter(el, target), 400);
});

/* ---- CATALOGUE TABLE ---- */
let activeFilter = 'all';

function renderCatalogue(filter) {
  const tbody = document.getElementById('catalogue-tbody');
  const filtered = filter === 'all' ? PRODUCTS :
                   filter === 'active' ? PRODUCTS.filter(p => p.stock === 'in') :
                   PRODUCTS.filter(p => p.stock !== 'in');
  tbody.innerHTML = filtered.map(p => {
    const stockClass = p.stock === 'in' ? 'stock-in' : p.stock === 'low' ? 'stock-low' : 'stock-out';
    const stockText  = p.stock === 'in' ? 'In Stock' : p.stock === 'low' ? 'Low Stock' : 'Out of Stock';
    return `
      <tr data-id="${p.id}">
        <td>
          <div class="prod-cell">
            <div class="prod-thumb">${p.initials}</div>
            <div>
              <span class="prod-name">${p.name}</span>
              <span class="prod-texture">${p.texture}</span>
            </div>
          </div>
        </td>
        <td>${p.type}</td>
        <td>${p.skus}</td>
        <td><span class="stock-badge ${stockClass}">${stockText}</span></td>
        <td style="font-weight:600;color:var(--accent)">${p.revenue}</td>
        <td>
          <button class="action-btn" onclick="editProduct(${p.id})">Edit</button>
          <button class="action-btn" onclick="viewProduct(${p.id})">View</button>
        </td>
      </tr>`;
  }).join('');
}

renderCatalogue('all');

document.querySelectorAll('.cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeFilter = tab.dataset.filter;
    renderCatalogue(activeFilter);
  });
});

function editProduct(id) { showToast(`Editing product #${id}…`); }
function viewProduct(id) { showToast(`Viewing product #${id}…`); }

/* ---- ACTIVITY TABLE ---- */
function renderOrders() {
  const tbody = document.getElementById('activity-tbody');
  tbody.innerHTML = ORDERS.map(o => {
    const cls = `status-${o.status}`;
    const label = o.status.charAt(0).toUpperCase() + o.status.slice(1);
    return `
      <tr>
        <td><span class="order-id">${o.id}</span></td>
        <td>${o.customer}</td>
        <td>${o.product}</td>
        <td style="font-weight:600">${o.amount}</td>
        <td style="color:var(--text-secondary)">${o.date}</td>
        <td><span class="status-badge ${cls}">${label}</span></td>
      </tr>`;
  }).join('');
}
renderOrders();

/* ---- REVENUE BAR CHART (Canvas) ---- */
function drawRevenueChart() {
  const canvas = document.getElementById('revenue-chart');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth;
  const H = wrap.clientHeight || 140;
  canvas.width  = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width  = W + 'px';
  canvas.style.height = H + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const data    = REVENUE_DATA.values;
  const labels  = REVENUE_DATA.labels;
  const n       = data.length;
  const padL    = 32, padR = 8, padT = 10, padB = 28;
  const chartW  = W - padL - padR;
  const chartH  = H - padT - padB;
  const maxVal  = Math.max(...data) * 1.15;
  const barW    = (chartW / n) * 0.55;
  const gap     = chartW / n;

  /* grid lines */
  ctx.strokeStyle = '#e8ecf4';
  ctx.lineWidth = 1;
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const y = padT + chartH - (chartH / steps) * i;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + chartW, y); ctx.stroke();
    ctx.fillStyle = '#a0a8b8';
    ctx.font = '9px Inter, sans-serif';
    ctx.textAlign = 'right';
    const val = ((maxVal / steps) * i).toFixed(1);
    ctx.fillText('₹' + val + 'L', padL - 4, y + 3);
  }

  /* bars */
  const currentM = 3; // April = index 3 is current
  data.forEach((val, i) => {
    const x   = padL + gap * i + gap / 2 - barW / 2;
    const bH  = (val / maxVal) * chartH;
    const y   = padT + chartH - bH;
    const isProjected = i > currentM;
    const isCurrent   = i === currentM;

    if (isProjected) {
      ctx.fillStyle = '#dfe3f5';
    } else if (isCurrent) {
      const grad = ctx.createLinearGradient(x, y, x, padT + chartH);
      grad.addColorStop(0, '#0A2EFF');
      grad.addColorStop(1, '#4F6BFF');
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = '#c7d0ff';
    }

    /* rounded top corners */
    const r = Math.min(4, barW / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + barW - r, y);
    ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
    ctx.lineTo(x + barW, padT + chartH);
    ctx.lineTo(x, padT + chartH);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();

    /* label */
    ctx.fillStyle = isCurrent ? '#0A2EFF' : '#a0a8b8';
    ctx.font = `${isCurrent ? 600 : 400} 10px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, padT + chartH + 16);
  });
}

/* ---- DONUT CHART (Canvas) ---- */
function drawDonutChart() {
  const canvas = document.getElementById('donut-chart');
  if (!canvas) return;
  const dpr  = window.devicePixelRatio || 1;
  const size = 150;
  canvas.width  = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width  = size + 'px';
  canvas.style.height = size + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const cx = size / 2, cy = size / 2;
  const outerR = size / 2 - 6;
  const innerR = outerR * 0.65;
  let angle = -Math.PI / 2;

  MIX_DATA.forEach(seg => {
    const slice = (seg.pct / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outerR, angle, angle + slice);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    angle += slice;
  });

  /* punch inner circle */
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
}

function renderDonutLegend() {
  const el = document.getElementById('donut-legend');
  if (!el) return;
  el.innerHTML = MIX_DATA.slice(0, 4).map(seg => `
    <div class="donut-legend-item">
      <div class="legend-dot-label">
        <div class="legend-dot" style="background:${seg.color}"></div>
        <span class="legend-label">${seg.label}</span>
      </div>
      <span class="legend-pct">${seg.pct}%</span>
    </div>`).join('');
}

/* ---- MODAL ---- */
const overlay      = document.getElementById('dash-modal-overlay');
const btnAddProd   = document.getElementById('btn-add-product');
const btnClose     = document.getElementById('dash-modal-close');
const btnCancel    = document.getElementById('btn-modal-cancel');
const btnSave      = document.getElementById('btn-modal-save');

function openModal()  { overlay.classList.add('open'); }
function closeModal() { overlay.classList.remove('open'); }

if (btnAddProd) btnAddProd.addEventListener('click', openModal);
if (btnClose)   btnClose.addEventListener('click', closeModal);
if (btnCancel)  btnCancel.addEventListener('click', closeModal);
if (overlay)    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

if (btnSave) {
  btnSave.addEventListener('click', () => {
    const name    = document.getElementById('new-product-name').value.trim();
    const type    = document.getElementById('new-product-type').value;
    const skus    = parseInt(document.getElementById('new-product-skus').value) || 0;
    const stock   = document.getElementById('new-product-stock').value;
    const revenue = document.getElementById('new-product-revenue').value.trim();
    const texture = document.getElementById('new-product-texture').value.trim();
    if (!name) { showToast('Please enter a product name.', 'error'); return; }
    const initials = name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    const stockKey = stock === 'In Stock' ? 'in' : stock === 'Low Stock' ? 'low' : 'out';
    PRODUCTS.push({ id: PRODUCTS.length + 1, name, texture: texture || type, type, skus, stock: stockKey, revenue: `₹${revenue || 0}L`, initials });
    renderCatalogue(activeFilter);
    closeModal();
    showToast('Product added successfully!');
    // reset form
    ['new-product-name','new-product-skus','new-product-revenue','new-product-texture'].forEach(id => {
      document.getElementById(id).value = '';
    });
  });
}

/* ---- SIDEBAR NAV ---- */
document.querySelectorAll('.sidebar-nav-item').forEach(item => {
  item.addEventListener('click', function(e) {
    if (this.id === 'nav-viewsite') return;
    e.preventDefault();
    document.querySelectorAll('.sidebar-nav-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    showToast(`Navigating to ${this.textContent.trim()}…`);
  });
});

/* ---- PERIOD TABS ---- */
document.querySelectorAll('.period-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.period-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    drawRevenueChart();
  });
});

/* ---- TOAST NOTIFICATION ---- */
let toastTimeout;
function showToast(msg, type = 'success') {
  let toast = document.getElementById('dash-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'dash-toast';
    toast.style.cssText = `
      position:fixed;bottom:28px;right:28px;z-index:9999;
      padding:12px 20px;border-radius:10px;font-size:13px;font-weight:500;
      font-family:Inter,sans-serif;color:#fff;
      box-shadow:0 8px 30px rgba(0,0,0,0.15);
      transform:translateY(80px);opacity:0;
      transition:all 0.3s cubic-bezier(0.34,1.56,0.64,1);
      max-width:320px;line-height:1.4;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = type === 'error' ? '#dc2626' : '#0A2EFF';
  clearTimeout(toastTimeout);
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });
  toastTimeout = setTimeout(() => {
    toast.style.transform = 'translateY(80px)';
    toast.style.opacity = '0';
  }, 3200);
}

/* ---- SEARCH ---- */
const searchInput = document.getElementById('dash-search-input');
if (searchInput) {
  searchInput.addEventListener('input', function() {
    const q = this.value.toLowerCase();
    document.querySelectorAll('#catalogue-tbody tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
}

/* ---- INIT ---- */
function init() {
  drawRevenueChart();
  drawDonutChart();
  renderDonutLegend();
}

window.addEventListener('load', () => setTimeout(init, 100));
window.addEventListener('resize', () => {
  drawRevenueChart();
  drawDonutChart();
});
