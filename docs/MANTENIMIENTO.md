# Manual de Mantenimiento - EcoÁlamos

## Actualización de Datos

Para mantener la plataforma **EcoÁlamos** relevante, se recomienda actualizar la siguiente información periódicamente:

1. **Puntos UAESP (Mapa)**
   - Verificar trimestralmente la ubicación de los puntos limpios y contenedores de aceite en el portal oficial de la UAESP.
   - Archivo a modificar: `assets/js/mapa.js` (actualizar coordenadas `L.marker`).

2. **Calculadora de Huella**
   - Revisar anualmente los factores de emisión del IDEAM o GHG Protocol para Colombia.
   - Archivo a modificar: `assets/js/herramientas.js` (ajustar la lógica de puntajes en la sección 1).

3. **Recomendaciones ("Qué Hacer")**
   - Añadir nuevas prácticas según las campañas ambientales de la Alcaldía Mayor de Bogotá o la Alcaldía Local de Engativá.
   - Archivo a modificar: `que-hacer.html` (agregar nuevas tarjetas HTML y sus respectivos modales).

## Estilos y Componentes

- La plataforma utiliza **Tailwind CSS** vía CDN para facilitar el desarrollo sin necesidad de Node.js. Si el proyecto crece, se recomienda instalar Tailwind vía NPM para compilar un archivo CSS optimizado.
- El Header y Footer se inyectan dinámicamente mediante `assets/js/components.js` para evitar problemas de CORS al abrir los archivos localmente (`file://`). Cualquier cambio global en la navegación debe hacerse allí.
