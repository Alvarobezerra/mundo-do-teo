const ACCESS_STORAGE_KEY = 'mundo_do_teo_device_authorized_v1';
const ACCESS_PIN = '2018';
const ACCESS_TOKEN = 'teo-tablet-2026';

export function isDeviceAuthorized() {
  try {
    return localStorage.getItem(ACCESS_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function authorizeDevice() {
  try {
    localStorage.setItem(ACCESS_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}

function checkUrlToken() {
  try {
    const url = new URL(window.location.href);
    const token = url.searchParams.get('acesso');
    if (token === ACCESS_TOKEN) {
      authorizeDevice();
      url.searchParams.delete('acesso');
      window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
      return true;
    }
  } catch {
    // Ignore URL errors
  }
  return false;
}

export function initAccessGate(onUnlock) {
  if (checkUrlToken() || isDeviceAuthorized()) {
    if (typeof onUnlock === 'function') onUnlock();
    return;
  }

  const overlay = document.createElement('div');
  overlay.id = 'access-gate';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Acesso restrito ao tablet');
  overlay.innerHTML = `
    <div class="gate-card">
      <div class="gate-icon">🦉🔒</div>
      <h2 class="gate-title">Acesso do Tablet</h2>
      <p class="gate-subtitle">Digite o PIN de 4 dígitos para liberar este dispositivo.</p>
      <div class="gate-dots" id="gate-dots" aria-live="polite">
        <span class="gate-dot"></span>
        <span class="gate-dot"></span>
        <span class="gate-dot"></span>
        <span class="gate-dot"></span>
      </div>
      <p class="gate-error" id="gate-error" aria-live="assertive"></p>
      <div class="gate-keypad">
        ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Limpar', '0', '⌫']
          .map((key) => `<button type="button" class="gate-key" data-key="${key}">${key}</button>`)
          .join('')}
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  let entered = '';
  const dots = Array.from(overlay.querySelectorAll('.gate-dot'));
  const errorEl = overlay.querySelector('#gate-error');

  function updateDots() {
    dots.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < entered.length);
    });
  }

  function unlock() {
    authorizeDevice();
    overlay.remove();
    if (typeof onUnlock === 'function') onUnlock();
  }

  function handleDigit(digit) {
    if (entered.length >= 4) return;
    errorEl.textContent = '';
    entered += digit;
    updateDots();

    if (entered.length === 4) {
      if (entered === ACCESS_PIN) {
        setTimeout(unlock, 120);
      } else {
        errorEl.textContent = 'PIN incorreto. Tente novamente.';
        setTimeout(() => {
          entered = '';
          updateDots();
        }, 350);
      }
    }
  }

  function handleKeyInput(key) {
    if (key === 'Limpar') {
      entered = '';
      errorEl.textContent = '';
      updateDots();
    } else if (key === '⌫' || key === 'Backspace') {
      entered = entered.slice(0, -1);
      errorEl.textContent = '';
      updateDots();
    } else if (/^\d$/.test(key)) {
      handleDigit(key);
    }
  }

  overlay.addEventListener('click', (e) => {
    const btn = e.target.closest('.gate-key');
    if (!btn) return;
    handleKeyInput(btn.dataset.key);
  });

  const onKeyDown = (e) => {
    if (!document.body.contains(overlay)) {
      document.removeEventListener('keydown', onKeyDown);
      return;
    }
    if (e.key === 'Backspace' || /^\d$/.test(e.key)) {
      e.preventDefault();
      handleKeyInput(e.key);
    }
  };
  document.addEventListener('keydown', onKeyDown);
}
