// ── Foto de perfil ──
document.getElementById('photo-input').addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById('avatar-img');
    const ph  = document.getElementById('avatar-placeholder');
    img.src = e.target.result;
    img.style.display = 'block';
    ph.style.display  = 'none';
  };
  reader.readAsDataURL(file);
});

// ── Modal agregar certificado ──
const overlay      = document.getElementById('modal-overlay');
const closeBtn     = document.getElementById('modal-close');
const addBtn       = document.getElementById('add-cert-btn');
const saveBtn      = document.getElementById('modal-save');
const container    = document.getElementById('certs-container');
const uploadArea   = document.getElementById('upload-area');
const certImgInput = document.getElementById('cert-img-input');

let pendingImgData = null;

addBtn.addEventListener('click', () => overlay.classList.add('open'));
closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

function closeModal() {
  overlay.classList.remove('open');
  document.getElementById('cert-name').value    = '';
  document.getElementById('cert-issuer-in').value = '';
  document.getElementById('cert-date-in').value  = '';
  uploadArea.textContent = '📎 Haz clic para subir la imagen del diploma';
  uploadArea.classList.remove('has-file');
  pendingImgData = null;
  certImgInput.value = '';
}

certImgInput.addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    pendingImgData = e.target.result;
    uploadArea.textContent = '✅ ' + file.name;
    uploadArea.classList.add('has-file');
  };
  reader.readAsDataURL(file);
});

saveBtn.addEventListener('click', () => {
  const name   = document.getElementById('cert-name').value.trim();
  const issuer = document.getElementById('cert-issuer-in').value.trim();
  const date   = document.getElementById('cert-date-in').value.trim();
  if (!name) { document.getElementById('cert-name').focus(); return; }

  const imgSrc    = pendingImgData || '';
  const badgeHtml = imgSrc
    ? `<img src="${imgSrc}" alt="certificado">`
    : '🏅';

  const card = document.createElement('div');
  card.className   = 'cert-card';
  card.dataset.img = imgSrc;
  card.innerHTML   = `
    <div class="cert-badge">${badgeHtml}</div>
    <div class="cert-info">
      <div class="cert-title">${name}</div>
      <div class="cert-issuer">${issuer || 'Sin especificar'}</div>
      ${date   ? `<div class="cert-date">${date}</div>` : ''}
      ${imgSrc ? `<span class="cert-view-btn" onclick="openLightbox(this.closest('.cert-card').dataset.img)">Ver diploma →</span>` : ''}
    </div>`;
  container.appendChild(card);
  closeModal();
});

// ── Lightbox ──
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbClose  = document.getElementById('lb-close');

function openLightbox(src) {
  if (!src) return;
  lbImg.src = src;
  lightbox.classList.add('open');
}

lbClose.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('open'); });
