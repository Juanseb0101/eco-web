**Proyecto: EcoÁlamos**  
**Versión: 1.0**  
**Fecha: 08 de mayo de 2026**

**Elaborado por:** Juan Sebastian

---

### **1. Introducción y Visión del Proyecto**

**EcoÁlamos** es una plataforma web educativa e interactiva que busca sensibilizar y motivar a los residentes del barrio Álamos (Localidad de Engativá, Bogotá D.C.) a adoptar prácticas sostenibles desde el hogar para contribuir a la mitigación del cambio climático (ODS 13 - Acción por el Clima).

**Visión:** Crear una experiencia digital cercana, visualmente atractiva y útil que combine información localizada del barrio con herramientas interactivas, fomentando el cambio de hábitos ambientales en la comunidad mediante un diseño moderno, accesible y optimizado para dispositivos móviles.

**Objetivo general:** Desarrollar una plataforma web multi-página responsive que informe, eduque y motive a los residentes del barrio Álamos a reducir su huella de carbono mediante acciones concretas desde casa, fortaleciendo la educación ambiental local y la participación comunitaria.

---

### **2. Requisitos Funcionales**

#### **2.1 Estructura de la Web (Multi-página)**

* **6 secciones principales** con navegación fija en el header (disponible en todas las páginas):
  * **Inicio**
  * **Qué Hacer** (Recomendaciones desde Casa)
  * **Herramientas**
  * **Mi Barrio** (Mapas y Recursos Locales)
  * **Comunidad**
  * **El Proyecto**

* Cada sección tendrá su propia página HTML y contendrá:
  * **Inicio**: Hero impactante + bloques de valor inmediato.
  * **Qué Hacer**: Grid de recomendaciones prácticas por categorías.
  * **Herramientas**: Calculadora de huella de carbono, Quiz de sostenibilidad y Formulario de Compromisos Climáticos.
  * **Mi Barrio**: Mapa interactivo principal con filtros.
  * **Comunidad**: Testimonios, galería y formas de participación.
  * **El Proyecto**: Información institucional, objetivos y documentación.

#### **2.2 Funcionalidades Interactivas**

* **Calculadora de huella de carbono** personalizada (JavaScript) con metodología basada en factores del IDEAM / GHG Protocol adaptados a contexto colombiano.
* **Quiz** interactivo: “¿Qué tan sostenible es tu hogar en Álamos?” con resultados y recomendaciones.
* **Formulario de Compromisos Climáticos** (Pledge) con contador comunitario visible.
* **Mapa Interactivo** con Leaflet.js + OpenStreetMap:
  * Filtros por capas (Puntos de reciclaje UAESP, Parques, Canales y humedales, JAC).
  * Pins personalizados y vista del barrio Álamos.
* **Modales** para detalles de recomendaciones y visualización ampliada del mapa.

#### **2.3 Otras funcionalidades**

* Diseño **mobile-first** y totalmente responsive.
* Formulario de sugerencias para la comunidad.
* Fechas de última actualización visibles en secciones con datos.
* Integración de política de privacidad y consentimiento en formularios (Ley 1581 de 2012).
* Botones de compartir en WhatsApp y Facebook.
* Indicadores de impacto (contadores de compromisos y visitas).

---

### **3. Requisitos No Funcionales**

* **Rendimiento**: Carga menor a 3 segundos en conexiones móviles 3G/4G (común en estratos 2-3).
* **Accesibilidad**: Cumplir WCAG 2.1 nivel AA (contraste, alt texts, navegación por teclado, labels en formularios).
* **SEO básico**: Meta tags, Open Graph para redes sociales y URLs amigables.
* **Mantenimiento**: Datos dinámicos enlazados a fuentes oficiales (RMCAB, UAESP) y documento MANTENIMIENTO.md.
* **Privacidad**: Política de privacidad clara y consentimiento explícito en formularios.
* **Tecnologías base**:
  * HTML5, CSS3 (Flexbox + Grid + Custom Properties)
  * Vanilla JavaScript (ES6+)
  * Tailwind CSS o Bootstrap para estilos
  * Leaflet.js para mapas

**Librerías recomendadas**: Leaflet.js, Swiper.js (sliders), Font Awesome (íconos).

---

### **4. Diseño Visual y Estilo**

* **Paleta de colores**:
  * **Inicio, Herramientas y Comunidad**: Palette1 (tonos claros y frescos: `#f2f7f5`, `#00473e`, `#faae2b`).
  * **Qué Hacer, Mi Barrio y El Proyecto**: Palette2 (tonos más profundos y ecológicos: `#00473e` dominante, `#f2f7f5` en cards).

* **Hero de Inicio**: Imagen “hero.jpeg” con overlay oscuro (opacidad 40-60%) para mejorar legibilidad del texto.

* **Estilo general**:
  * Ilustraciones vectoriales amigables y optimistas.
  * Mucho espacio en blanco y jerarquía visual clara.
  * Animaciones sutiles en hover y scroll.
  * Tipografía: Sans-serif limpia y legible (Inter o sistema).
  * Header fijo con logo “EcoÁlamos” y menú de navegación.

---

### **5. Requisitos de Contenido**

* Todos los contenidos deben estar adaptados al contexto real del barrio Álamos (Engativá):
  * Recomendaciones prácticas desde casa.
  * Datos locales (Canal Los Ángeles, estación RMCAB Las Ferias, puntos UAESP cercanos, humedal Jaboque).
* Textos claros, cercanos y libres de tecnicismos excesivos.
* Imágenes e ilustraciones: libres de derechos o creadas para el proyecto.
* Contenido bilingüe no requerido (solo español).

---

### **6. Plan de Entrega**

Se entregará el proyecto completo en la siguiente estructura de carpetas:
eco-alamos/
├── index.html
├── que-hacer.html
├── herramientas.html
├── mi-barrio.html
├── comunidad.html
├── el-proyecto.html
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
├── components/ (header.html, footer.html, etc.)
├── docs/
│   ├── MANTENIMIENTO.md
│   └── POLITICA-PRIVACIDAD.md
└── README.md