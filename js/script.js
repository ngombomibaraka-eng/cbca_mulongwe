/* ============================================================
   3è CBCA MULONGWE — Script global
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  initReveal();
  initChat();
  initActiveNav();
  initFormValidation();
});

/* ---------- Surligner le lien actif ---------- */
function initActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ---------- Animation au scroll ---------- */
function initReveal() {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
}

/* ---------- Chatbot ---------- */
function initChat() {
  const input = document.getElementById('chatbot-input');
  if (input) {
    input.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendMessage();
      }
    });
  }
}

function toggleChat() {
  const container = document.getElementById('chatbot-container');
  if (container) container.classList.toggle('open');
}

function sendMessage() {
  const input = document.getElementById('chatbot-input');
  const messages = document.getElementById('chatbot-messages');
  if (!input || !messages) return;

  const text = input.value.trim();
  if (!text) return;

  // Message utilisateur
  const userMsg = document.createElement('p');
  userMsg.innerHTML = '<strong>Vous :</strong> ' + text;
  userMsg.style.background = 'var(--cbca-cream-3)';
  messages.appendChild(userMsg);

  input.value = '';

  // Réponse simulée
  setTimeout(function () {
    const reply = document.createElement('p');
    reply.innerHTML = '<strong>Assistant :</strong> Merci pour votre message. Un responsable vous répondra bientôt. Vous pouvez aussi nous appeler au +243 970 096 597.';
    messages.appendChild(reply);
    messages.scrollTop = messages.scrollHeight;
  }, 600);

  messages.scrollTop = messages.scrollHeight;
}

/* ---------- Validation de formulaire ---------- */
function initFormValidation() {
  const forms = document.querySelectorAll('.needs-validation');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        e.preventDefault();
        const success = document.getElementById('form-success');
        if (success) {
          form.classList.add('d-none');
          success.classList.remove('d-none');
        }
      }
      form.classList.add('was-validated');
    });
  });
}

function resetContactForm() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form && success) {
    form.reset();
    form.classList.remove('d-none', 'was-validated');
    success.classList.add('d-none');
  }
}