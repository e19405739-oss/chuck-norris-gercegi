const categories = [
  "animal", "career", "celebrity", "dev", "explicit", "fashion", "food", "history", "money", "movie", "music", "political", "religion", "science", "sport", "travel"
];

const fallbackJokes = [
  { value: "Chuck Norris sıfıra bölebilir.", categories: ["dev"] },
  { value: "Chuck Norris'un kodları derlenmez, çalıştırılır.", categories: ["dev"] },
  { value: "Chuck Norris 'Hello World' yazdı, dünya selamladı.", categories: ["dev"] },
  { value: "Chuck Norris bir döngü yazdı, sonsuza kadar çalışmadı, evren bitti.", categories: ["dev"] },
  { value: "Chuck Norris klavyesine dokunmaz, klavyeye emir verir.", categories: ["dev"] },
  { value: "Chuck Norris bir hata buldu, hata kendini düzeltti.", categories: ["dev"] },
  { value: "Chuck Norris Google'ı arar.", categories: ["general"] },
  { value: "Chuck Norris'un parmak izi bir şifreleme algoritmasıdır.", categories: ["science"] },
  { value: "Chuck Norris push-up yaparken dünyayı aşağı itiyor.", categories: ["sport"] },
  { value: "Chuck Norris'un ağzından çıkan her söz bir RFC standartıdır.", categories: ["dev"] }
];

const card = document.getElementById('factCard');
const jokeText = document.getElementById('jokeText');
const jokeCategory = document.getElementById('jokeCategory');
const newFactBtn = document.getElementById('newFactBtn');
const shareBtn = document.getElementById('shareBtn');
const filterGroup = document.getElementById('filterGroup');
const toastContainer = document.getElementById('toastContainer');

let currentCategory = 'any';
let currentJoke = null;
let isFlipped = false;

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove());
  }, 3000);
}

function renderFilters() {
  filterGroup.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.className = 'filter-btn active';
  allBtn.textContent = 'Hepsi';
  allBtn.dataset.category = 'any';
  filterGroup.appendChild(allBtn);

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    btn.dataset.category = cat;
    filterGroup.appendChild(btn);
  });

  filterGroup.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterGroup.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    fetchJoke();
  });
}

async function fetchJoke() {
  if (isFlipped) flipCard(false);
  card.classList.add('loading');
  newFactBtn.disabled = true;

  let jokeData = null;
  const url = currentCategory === 'any' 
    ? 'https://api.chucknorris.io/jokes/random' 
    : `https://api.chucknorris.io/jokes/random?category=${currentCategory}`;

  try {
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    jokeData = await res.json();
  } catch (err) {
    console.warn('API Hatası, yerel verilere dönülüyor:', err);
    const filtered = currentCategory === 'any' 
      ? fallbackJokes 
      : fallbackJokes.filter(j => j.categories.includes(currentCategory));
    jokeData = filtered.length 
      ? { value: filtered[Math.floor(Math.random() * filtered.length)].value, categories: [currentCategory] }
      : { value: fallbackJokes[0].value, categories: ['dev'] };
    showToast('İnternetsiz mod: Yerel şaka yüklendi', 'error');
  } finally {
    card.classList.remove('loading');
    newFactBtn.disabled = false;
  }

  if (jokeData) {
    currentJoke = jokeData;
    jokeText.textContent = jokeData.value;
    const cat = jokeData.categories?.[0] || 'genel';
    jokeCategory.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
  }
}

function flipCard(forceState) {
  const nextState = forceState !== undefined ? forceState : !isFlipped;
  if (nextState === isFlipped) return;
  
  isFlipped = nextState;
  card.classList.toggle('flipped', isFlipped);
  card.querySelector('.card-front').setAttribute('aria-hidden', isFlipped);
  card.querySelector('.card-back').setAttribute('aria-hidden', !isFlipped);
  card.setAttribute('aria-label', isFlipped ? 'Öne dönmek için tıkla' : 'Arkaya dönmek için tıkla');
}

async function shareAsImage() {
  if (!currentJoke) return;
  shareBtn.disabled = true;
  shareBtn.innerHTML = `<svg class="loader" style="width:20px;height:20px;border-width:2px" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" stroke-width="3" stroke-dasharray="30 100" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/></svg> Oluşturuluyor...`;

  try {
    const canvas = document.createElement('canvas');
    const scale = window.devicePixelRatio || 1;
    canvas.width = 420 * scale;
    canvas.height = 560 * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    // Arka Plan
    const grad = ctx.createLinearGradient(0, 0, 420, 560);
    grad.addColorStop(0, '#2d2d2d');
    grad.addColorStop(1, '#1a1a1a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 420, 560);

    // Halka Gradyan Efekti (Basitleştirilmiş)
    ctx.globalAlpha = 0.1;
    const g1 = ctx.createRadialGradient(100, 100, 0, 100, 100, 200);
    g1.addColorStop(0, '#ff6b00'); g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1; ctx.fillRect(0, 0, 420, 560);
    const g2 = ctx.createRadialGradient(320, 460, 0, 320, 460, 200);
    g2.addColorStop(0, '#ff9f43'); g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, 420, 560);
    ctx.globalAlpha = 1;

    // Metin
    ctx.fillStyle = '#fff8e7';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px system-ui';
    ctx.fillText('Chuck Norris Gerçeği', 210, 60);

    // Şaka Metni (Word Wrap)
    ctx.font = '24px system-ui';
    ctx.fillStyle = '#fff8e7';
    const words = currentJoke.value.split(' ');
    let line = '';
    let y = 200;
    const maxWidth = 360;
    words.forEach(word => {
      const testLine = line + word + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && line !== '') {
        ctx.fillText(line, 210, y);
        line = word + ' ';
        y += 36;
      } else {
        line = testLine;
      }
    });
    ctx.fillText(line, 210, y);

    // Kategori Etiketi
    y += 60;
    const cat = currentJoke.categories?.[0] || 'genel';
    ctx.font = 'bold 14px system-ui';
    ctx.fillStyle = '#ff6b00';
    ctx.fillText(cat.toUpperCase(), 210, y);

    // Alt Bilgi
    ctx.font = '14px system-ui';
    ctx.fillStyle = 'rgba(255,248,231,0.5)';
    ctx.fillText('chucknorris.io', 210, 520);

    // Paylaşım
    canvas.toBlob(async blob => {
      const file = new File([blob], 'chuck-norris-fact.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Chuck Norris Gerçeği' });
        showToast('Paylaşıldı!');
      } else {
        // Fallback: İndir
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'chuck-norris-fact.png';
        a.click();
        URL.revokeObjectURL(a.href);
        showToast('Görsel indirildi (Paylaşım API desteklenmiyor)');
      }
    }, 'image/png');
  } catch (err) {
    console.error('Paylaşım hatası:', err);
    showToast('Görsel oluşturulamadı', 'error');
  } finally {
    shareBtn.disabled = false;
    shareBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="19" r="3"/><path d="M13 19a5 5 0 0 1-5-5"/><path d="M19 5a5 5 0 0 1 5 5"/></svg> Paylaş`;
  }
}

// Event Listeners
card.addEventListener('click', () => flipCard());
card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(); } });
newFactBtn.addEventListener('click', fetchJoke);
shareBtn.addEventListener('click', shareAsImage);

// Init
renderFilters();
fetchJoke();

// Yıl Gösterici (Dosya anlamı için)
console.log(`%cChuck Norris Gerçeği %c${new Date().getFullYear()}`, 'font-size:12px;color:#ff6b00;font-weight:bold', 'font-size:12px;color:#888');
