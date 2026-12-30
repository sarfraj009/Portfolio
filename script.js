const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav a').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

// ── PARTICLES ──
(function () {
  const container = document.getElementById('particles');
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    const colors = ['#facc15', '#fde047', '#eab308', '#ffd21f', '#ca8a04'];
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random() * 100}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration:${Math.random() * 20 + 10}s;
      animation-delay:${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
})();

// ── TYPING EFFECT ──
const phrases = ['B.Tech CSE Student', 'Frontend Developer', 'Java Programmer', 'AI Enthusiast', 'Hackathon Achiever'];
let pi = 0, ci = 0, del = false;
function type() {
  const el = document.getElementById('typed-text');
  const phrase = phrases[pi];
  if (!del) {
    el.textContent = phrase.slice(0, ++ci);
    if (ci === phrase.length) { del = true; setTimeout(type, 2000); return }
  } else {
    el.textContent = phrase.slice(0, --ci);
    if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; setTimeout(type, 400); return }
  }
  setTimeout(type, del ? 60 : 110);
}
type();

// ── THEME TOGGLE ──
const btn = document.getElementById('themeBtn');
btn.addEventListener('click', () => {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
  btn.textContent = dark ? '🌙 Dark' : '☀️ Light';
});

// ── MOBILE MENU ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open') }

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Animate skill bars
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.transform = `scaleX(${bar.dataset.width})`;
        bar.classList.add('animated');
      });
    }
  });
}, { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── SCROLL TO TOP ──
const scrollBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  scrollBtn.classList.toggle('visible', window.scrollY > 400);
});

// ── CONTACT FORM (Email via FormSubmit + WhatsApp) ──
const CONTACT_EMAIL = 'sarfraj07202@gmail.com';
const WHATSAPP_NUMBER = '919682920950';

function getFormValues() {
  return {
    name: document.getElementById('fname').value.trim(),
    email: document.getElementById('femail').value.trim(),
    subject: document.getElementById('fsubject').value.trim(),
    message: document.getElementById('fmessage').value.trim()
  };
}

function showFormStatus(type, text) {
  const successEl = document.getElementById('formSuccess');
  const errorEl = document.getElementById('formError');
  successEl.style.display = 'none';
  errorEl.style.display = 'none';
  if (type === 'success') {
    successEl.textContent = text;
    successEl.style.display = 'block';
  } else {
    errorEl.textContent = text;
    errorEl.style.display = 'block';
  }
}

async function sendMail(event) {
  if (event) event.preventDefault();
  const { name, email, subject, message } = getFormValues();
  if (!name || !email || !message) {
    showFormStatus('error', '⚠️ Please fill in Name, Email, and Message.');
    return false;
  }

  if (window.location.protocol === 'file:') {
    showFormStatus('error', '⚠️ Direct email works after hosting (or via Live Server). Abhi ke liye "Send on WhatsApp" use karein!');
    return false;
  }

  const btn = document.getElementById('emailSubmitBtn');
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = '⏳ Sending...';

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: subject || `New Portfolio Message from ${name}`,
        subject: subject || 'Portfolio Contact',
        message,
        _template: 'table',
        _captcha: 'false'
      })
    });

    const data = await res.json();
    if (res.ok && (data.success === 'true' || data.success === true)) {
      showFormStatus('success', '✅ Email sent successfully! I will get back to you soon.');
      document.getElementById('contactForm').reset();
    } else {
      showFormStatus('error', `⚠️ ${data.message || 'Email send nahi ho paya. Please try "Send on WhatsApp".'}`);
    }
  } catch (err) {
    showFormStatus('error', '⚠️ Network error — please try again or use "Send on WhatsApp".');
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
  return false;
}

function sendWhatsApp() {
  const { name, email, subject, message } = getFormValues();
  if (!name || !email || !message) {
    showFormStatus('error', '⚠️ Please fill in Name, Email, and Message first.');
    return;
  }
  const text = `Hi Sarapharaj,\n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject || 'Portfolio Contact'}\n\n*Message:*\n${message}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');
  showFormStatus('success', '✅ Opening WhatsApp with your message...');
}

// ── SMOOTH SCROLL FOR NAV LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});