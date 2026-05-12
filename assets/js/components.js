// assets/js/components.js

const headerHTML = `
  <div id="main-header-container" class="fixed w-full top-0 z-50 transition-all duration-300 bg-white shadow-md">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <a href="index.html" class="flex items-center gap-2 text-2xl font-bold text-p1-dark hover:text-p1-accent transition-colors">
            <svg class="w-8 h-8 text-p1-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            EcoÁlamos
          </a>
        </div>
        
        <!-- Desktop Menu -->
        <nav class="hidden md:flex space-x-6 items-center">
          <a href="index.html" class="nav-link text-p1-dark font-medium hover:text-p1-accent transition-colors" data-page="index">Inicio</a>
          <a href="que-hacer.html" class="nav-link text-p1-dark font-medium hover:text-p1-accent transition-colors" data-page="que-hacer">Qué Hacer</a>
          <a href="herramientas.html" class="nav-link text-p1-dark font-medium hover:text-p1-accent transition-colors" data-page="herramientas">Herramientas</a>
          <a href="mi-barrio.html" class="nav-link text-p1-dark font-medium hover:text-p1-accent transition-colors" data-page="mi-barrio">Mi Barrio</a>
          <a href="comunidad.html" class="nav-link text-p1-dark font-medium hover:text-p1-accent transition-colors" data-page="comunidad">Comunidad</a>
          <a href="el-proyecto.html" class="nav-link text-p1-dark font-medium hover:text-p1-accent transition-colors" data-page="el-proyecto">El Proyecto</a>
        </nav>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button id="mobile-menu-btn" class="text-p1-dark hover:text-p1-accent focus:outline-none transition-colors" aria-label="Abrir menú">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="md:hidden bg-white border-t border-gray-100">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-inner">
        <a href="index.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-p1-dark hover:bg-p1-light hover:text-p1-accent" data-page="index">Inicio</a>
        <a href="que-hacer.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-p1-dark hover:bg-p1-light hover:text-p1-accent" data-page="que-hacer">Qué Hacer</a>
        <a href="herramientas.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-p1-dark hover:bg-p1-light hover:text-p1-accent" data-page="herramientas">Herramientas</a>
        <a href="mi-barrio.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-p1-dark hover:bg-p1-light hover:text-p1-accent" data-page="mi-barrio">Mi Barrio</a>
        <a href="comunidad.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-p1-dark hover:bg-p1-light hover:text-p1-accent" data-page="comunidad">Comunidad</a>
        <a href="el-proyecto.html" class="mobile-nav-link block px-3 py-2 rounded-md text-base font-medium text-p1-dark hover:bg-p1-light hover:text-p1-accent" data-page="el-proyecto">El Proyecto</a>
      </div>
    </div>
  </div>
`;

const footerHTML = `
  <footer class="bg-p1-dark text-white pt-12 pb-8">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <!-- Brand -->
        <div class="md:col-span-1">
          <a href="index.html" class="flex items-center gap-2 text-2xl font-bold text-white mb-4">
            <svg class="w-8 h-8 text-p1-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            EcoÁlamos
          </a>
          <p class="text-gray-300 text-sm">
            Fomentando prácticas sostenibles desde el hogar en el barrio Álamos, Engativá.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h3 class="text-lg font-semibold mb-4 text-p1-accent">Navegación</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li><a href="index.html" class="hover:text-white transition-colors">Inicio</a></li>
            <li><a href="que-hacer.html" class="hover:text-white transition-colors">Qué Hacer</a></li>
            <li><a href="herramientas.html" class="hover:text-white transition-colors">Herramientas</a></li>
            <li><a href="mi-barrio.html" class="hover:text-white transition-colors">Mi Barrio</a></li>
          </ul>
        </div>
        
        <!-- Links 2 -->
        <div>
          <h3 class="text-lg font-semibold mb-4 text-p1-accent">Conócenos</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li><a href="comunidad.html" class="hover:text-white transition-colors">Comunidad</a></li>
            <li><a href="el-proyecto.html" class="hover:text-white transition-colors">El Proyecto</a></li>
            <li><a href="docs/MANTENIMIENTO.md" class="hover:text-white transition-colors">Mantenimiento</a></li>
            <li><a href="docs/POLITICA-PRIVACIDAD.md" class="hover:text-white transition-colors">Privacidad</a></li>
          </ul>
        </div>

        <!-- Social & Contact -->
        <div>
          <h3 class="text-lg font-semibold mb-4 text-p1-accent">Conecta</h3>
          <div class="flex space-x-4 mb-4">
            <a href="#" class="text-gray-300 hover:text-white transition-colors" aria-label="Facebook">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fill-rule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clip-rule="evenodd" />
              </svg>
            </a>
            <a href="#" class="text-gray-300 hover:text-white transition-colors" aria-label="WhatsApp">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                 <path d="M12.031 0C5.385 0 .002 5.383.002 12.029c0 2.12.553 4.192 1.606 6.015L.034 24l6.115-1.604c1.761 1.002 3.75 1.53 5.882 1.53 6.646 0 12.029-5.383 12.029-12.029C24.06 5.383 18.677 0 12.031 0zm3.626 17.15c-.152.428-.888.809-1.25.845-.362.036-.888.164-2.886-.662-2.399-.994-3.929-3.447-4.045-3.602-.116-.155-.965-1.286-.965-2.453 0-1.167.608-1.741.821-1.99.213-.249.464-.312.617-.312s.311.001.442.007c.131.006.315-.05.494.382.179.432.612 1.493.666 1.603.054.11.089.239.012.394-.077.155-.116.251-.233.388-.117.137-.246.29-.352.404-.116.126-.239.264-.105.495.134.231.597.986 1.284 1.599.887.79 1.628 1.042 1.861 1.156.233.114.368.095.503-.06.135-.155.584-.683.74-.917.156-.234.312-.195.526-.116.214.079 1.353.637 1.586.753.233.116.388.174.446.27.058.096.058.558-.094.986z"/>
              </svg>
            </a>
          </div>
          <p class="text-sm text-gray-400">
            Comparte la iniciativa con tus vecinos.
          </p>
        </div>
      </div>
      
      <div class="border-t border-gray-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>&copy; 2026 EcoÁlamos. Todos los derechos reservados.</p>
        <p class="mt-2 md:mt-0">Diseñado para la comunidad de Engativá.</p>
      </div>
    </div>
  </footer>
`;

// Function to inject components
function injectComponents() {
  const headerEl = document.getElementById('main-header');
  const footerEl = document.getElementById('main-footer');
  
  if (headerEl) headerEl.innerHTML = headerHTML;
  if (footerEl) footerEl.innerHTML = footerHTML;

  // Set active class based on current page
  const path = window.location.pathname;
  let pageName = path.split('/').pop().replace('.html', '');
  if (pageName === '' || pageName === 'index') pageName = 'index';
  
  // Highlight desktop menu
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    if (link.dataset.page === pageName) {
      link.classList.add('text-p1-accent', 'font-bold');
      link.classList.remove('text-p1-dark');
    }
  });

  // Highlight mobile menu
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  mobileNavLinks.forEach(link => {
    if (link.dataset.page === pageName) {
      link.classList.add('bg-p1-light', 'text-p1-accent', 'font-bold');
    }
  });
}

// Run injection immediately
injectComponents();
