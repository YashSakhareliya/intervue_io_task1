// Mobile menu toggle (simple)
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('.nav-actions');
    
    mobileBtn.addEventListener('click', () => {
      if (nav.style.display === 'flex') {
        nav.style.display = '';
      } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '60px';
        nav.style.right = '20px';
        nav.style.background = '#fff';
        nav.style.padding = '10px';
        nav.style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)';
        nav.style.borderRadius = '10px';
        nav.style.zIndex = 1000;
        nav.style.minWidth = '200px';
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 480 && nav.style.display === 'flex') {
        if (!nav.contains(e.target) && !mobileBtn.contains(e.target)) {
          nav.style.display = '';
        }
      }
    });

    // Accordion behavior
    document.querySelectorAll('.acc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        // close all for exclusive open; remove if want multiple open
        document.querySelectorAll('.acc-btn').forEach(b => {
          b.setAttribute('aria-expanded', 'false');
          b.querySelector('.acc-icon').textContent = '+';
          b.nextElementSibling.style.display = 'none';
        });
        if (!expanded) {
          btn.setAttribute('aria-expanded', 'true');
          btn.querySelector('.acc-icon').textContent = '−';
          btn.nextElementSibling.style.display = 'block';
        }
      });
    });

    // Simple search filter (client-side): filters cards by title text
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.trim().toLowerCase();
      document.querySelectorAll('#resourcesGrid .card').forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const meta = card.querySelector('.meta small')?.textContent.toLowerCase() || '';
        if (!val || title.includes(val) || meta.includes(val)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });