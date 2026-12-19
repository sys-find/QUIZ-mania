document.addEventListener('DOMContentLoaded', () => {

  const settingsBtn = document.getElementById('settings-btn');
  const settingsModal = document.getElementById('settings-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  
  const themeBtns = document.querySelectorAll('.theme-btn');
  const toggleGlass = document.getElementById('toggle-glass-effect');
  const glassBlurRange = document.getElementById('glass-blur-range');
  const toggleParticles = document.getElementById('toggle-particles');
  
  const coinSpeedRange = document.getElementById('coin-speed-range');
  const coinFrictionRange = document.getElementById('coin-friction-range');
  const toggleCoinGlow = document.getElementById('toggle-coin-glow');
  const resetCoinBtn = document.getElementById('reset-coin-btn');
  
  const coinWrapper = document.querySelector('.coin-wrapper');
  const coinElement = document.getElementById('coin-element');
  const answerButtons = document.querySelectorAll('.answer-btn');
  const feedbackMessage = document.getElementById('feedback-message');
  const loginBtn = document.getElementById('login-btn');

  let currentAngleY = 0;
  let velocityY = 0;
  let isDragging = false;
  let lastMouseX = 0;
  let lastTime = Date.now();
  
  let baseAutoSpeed = parseFloat(coinSpeedRange.value);
  let friction = parseFloat(coinFrictionRange.value);

  function animateCoinPhysics() {
    if (!isDragging) {
      if (Math.abs(velocityY) > 0.05) {
        velocityY *= friction;
        currentAngleY += velocityY;
      } else {
        velocityY = 0;
        currentAngleY += baseAutoSpeed;
      }
    }

    coinElement.style.transform = `rotateX(10deg) rotateY(${currentAngleY}deg)`;
    requestAnimationFrame(animateCoinPhysics);
  }
  animateCoinPhysics();

  const handleStart = (clientX) => {
    isDragging = true;
    lastMouseX = clientX;
    lastTime = Date.now();
  };

  const handleMove = (clientX) => {
    if (!isDragging) return;
    const now = Date.now();
    const dt = Math.max(1, now - lastTime);
    const deltaX = clientX - lastMouseX;

    currentAngleY += deltaX * 0.8;
    velocityY = (deltaX / dt) * 12; 
    velocityY = Math.max(-25, Math.min(25, velocityY));

    lastMouseX = clientX;
    lastTime = now;
  };

  const handleEnd = () => {
    isDragging = false;
  };

  coinWrapper.addEventListener('mousedown', (e) => handleStart(e.clientX));
  window.addEventListener('mousemove', (e) => handleMove(e.clientX));
  window.addEventListener('mouseup', handleEnd);

  coinWrapper.addEventListener('touchstart', (e) => handleStart(e.touches[0].clientX));
  window.addEventListener('touchmove', (e) => handleMove(e.touches[0].clientX));
  window.addEventListener('touchend', handleEnd);

  coinSpeedRange.addEventListener('input', (e) => {
    let val = parseFloat(e.target.value);
    baseAutoSpeed = Math.max(0.5, Math.min(3.0, val));
  });

  coinFrictionRange.addEventListener('input', (e) => {
    friction = parseFloat(e.target.value);
  });

  toggleCoinGlow.addEventListener('change', (e) => {
    if (e.target.checked) {
      coinElement.classList.add('glow-active');
    } else {
      coinElement.classList.remove('glow-active');
    }
  });

  resetCoinBtn.addEventListener('click', () => {
    velocityY = 0;
    currentAngleY = 0;
  });

  settingsBtn.addEventListener('click', () => settingsModal.classList.remove('hidden'));
  closeModalBtn.addEventListener('click', () => settingsModal.classList.add('hidden'));
  window.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.classList.add('hidden');
  });

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      themeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.body.classList.remove('dark-theme', 'light-theme', 'cyber-theme');
      document.body.classList.add(`${btn.getAttribute('data-theme')}-theme`);
    });
  });

  toggleGlass.addEventListener('change', (e) => {
    document.body.classList.toggle('glass-enabled', e.target.checked);
  });
  glassBlurRange.addEventListener('input', (e) => {
    document.documentElement.style.setProperty('--glass-blur', `${e.target.value}px`);
  });

  answerButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const isCorrect = e.target.getAttribute('data-correct') === 'true';
      answerButtons.forEach(btn => btn.disabled = true);

      if (isCorrect) {
        e.target.classList.add('btn-correct');
        velocityY = 18;
        feedbackMessage.textContent = "Esatto! E la moneta da 1 Euro!";
        feedbackMessage.className = "feedback correct";
      } else {
        e.target.classList.add('btn-wrong');
        feedbackMessage.textContent = "Sbagliato! La risposta corretta era 1 Euro.";
        feedbackMessage.className = "feedback wrong";
      }
      feedbackMessage.classList.remove('hidden');
    });
  });

  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 35; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4
    });
  }

  function renderParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (toggleParticles.checked) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    requestAnimationFrame(renderParticles);
  }
  renderParticles();

  loginBtn.addEventListener('click', () => {
    alert("Funzionalita di Login in fase di sviluppo per la versione Beta!");
  });

});