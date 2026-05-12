// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const expanded = mobileMenu.classList.contains('open');
      mobileMenuBtn.setAttribute('aria-expanded', expanded);
    });
  }

  // Header scroll effect
  const headerContainer = document.getElementById('main-header-container');
  if (headerContainer) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        headerContainer.classList.add('header-scrolled');
      } else {
        headerContainer.classList.remove('header-scrolled');
      }
    });
  }

  // --- Phase 2: Qué Hacer (Filters & Modals) ---

  // Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.practice-card');

  if (filterBtns.length > 0 && cards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add to clicked
        btn.classList.add('active');

        const filterValue = btn.dataset.filter;

        cards.forEach(card => {
          if (filterValue === 'all' || card.dataset.category === filterValue) {
            card.style.display = 'block';
            // Slight delay for animation re-trigger if needed
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.display = 'none';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
          }
        });
      });
    });
  }

  // Modals
  const modalTriggers = document.querySelectorAll('.modal-trigger');
  const closeBtns = document.querySelectorAll('.close-modal');
  const modals = document.querySelectorAll('.modal-backdrop');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.dataset.target;
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
      }
    });
  });

  const closeModal = (modal) => {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
  };

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-backdrop');
      if (modal) closeModal(modal);
    });
  });

  // Close on backdrop click
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // --- Buzón de Ideas (Supabase) ---
  const buzonForm = document.getElementById('buzon-form');
  if (buzonForm) {
    const supabaseUrl = 'https://ltzetzilhjfynviarndn.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0emV0emlsaGpmeW52aWFybmRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzNTMyOTgsImV4cCI6MjA5MzkyOTI5OH0.CXUAKbG2ivROJe5CKuCKpS10TUqK5LWDFW884ICMVoM';
    
    let supabase = null;
    if (window.supabase) {
        supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
    }

    buzonForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const nombre = document.getElementById('buzon-nombre').value;
      const correo = document.getElementById('buzon-correo').value;
      const mensaje = document.getElementById('buzon-mensaje').value;
      const submitBtn = document.getElementById('buzon-submit');

      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      if (supabase) {
        try {
          const { error } = await supabase
            .from('sugerencias')
            .insert([
              { 
                nombre: nombre || null, 
                correo: correo || null, 
                mensaje: mensaje,
                fecha_creacion: new Date().toISOString()
              }
            ]);

          if (error) throw error;

          alert('¡Gracias por tu sugerencia! La hemos recibido correctamente.');
          buzonForm.reset();
        } catch (err) {
          console.error("Error al enviar sugerencia:", err);
          alert("Hubo un error al enviar tu mensaje. Por favor, intenta de nuevo.");
        } finally {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      } else {
        alert("Error: No se pudo conectar a la base de datos de Supabase.");
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });
  }

});
