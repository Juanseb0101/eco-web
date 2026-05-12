// assets/js/mapa.js

document.addEventListener('DOMContentLoaded', () => {

    const mapElement = document.getElementById('map');
    
    if (mapElement) {
        // Coordenadas aproximadas de Álamos, Engativá, Bogotá
        // Latitud: 4.6980, Longitud: -74.1160
        const alamosCoords = [4.6980, -74.1160];
        
        // Inicializar mapa
        const map = L.map('map').setView(alamosCoords, 15);

        // Añadir capa de OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Definir Iconos Personalizados (usando círculos de colores de Leaflet divIcon para simplicidad y estética)
        const createCustomIcon = (colorCode) => {
            return L.divIcon({
                className: 'custom-pin',
                html: `<div style="background-color: ${colorCode}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.5);"></div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12],
                popupAnchor: [0, -12]
            });
        };

        const iconUAESP = createCustomIcon('#22c55e'); // Green
        const iconParque = createCustomIcon('#86efac'); // Light Green
        const iconAgua = createCustomIcon('#3b82f6'); // Blue
        const iconJAC = createCustomIcon('#eab308'); // Yellow

        // Grupos de capas (Layer Groups)
        const layerUAESP = L.layerGroup().addTo(map);
        const layerParques = L.layerGroup().addTo(map);
        const layerAgua = L.layerGroup().addTo(map);
        const layerJAC = L.layerGroup().addTo(map);

        // --- Agregar Marcadores de Ejemplo (Coordenadas simuladas cerca de Álamos) ---

        // Puntos UAESP
        L.marker([4.6950, -74.1180], {icon: iconUAESP}).bindPopup('<h3>Punto de Reciclaje</h3><p>Entrega aquí material aprovechable limpio y seco (cartón, vidrio, plástico).</p>').addTo(layerUAESP);
        L.marker([4.7000, -74.1120], {icon: iconUAESP}).bindPopup('<h3>Punto Limpio - Aceite</h3><p>Recipiente para depositar botellas con aceite de cocina usado.</p>').addTo(layerUAESP);

        // Parques
        L.marker([4.6985, -74.1165], {icon: iconParque}).bindPopup('<h3>Parque Central Álamos</h3><p>Zona verde recuperada por la comunidad. ¡Ayúdanos a mantenerla libre de basura!</p>').addTo(layerParques);
        L.marker([4.6965, -74.1140], {icon: iconParque}).bindPopup('<h3>Parque de Bolsillo</h3><p>Punto de encuentro barrial y zona de recreación infantil.</p>').addTo(layerParques);

        // Canales y Humedales (Jaboque, Canal Los Ángeles)
        L.marker([4.7020, -74.1200], {icon: iconAgua}).bindPopup('<h3>Borde Humedal Jaboque</h3><p>Ecosistema vital. No arrojes escombros ni basuras cerca de la ronda del humedal.</p>').addTo(layerAgua);
        L.marker([4.6930, -74.1150], {icon: iconAgua}).bindPopup('<h3>Canal Los Ángeles</h3><p>Mantener el canal limpio previene inundaciones durante la temporada de lluvias.</p>').addTo(layerAgua);

        // Juntas de Acción Comunal (JAC)
        L.marker([4.6970, -74.1190], {icon: iconJAC}).bindPopup('<h3>Salón Comunal Álamos</h3><p>Sede de la JAC. Aquí se dictan talleres de educación ambiental los fines de semana.</p>').addTo(layerJAC);

        // --- Lógica de Filtros ---
        const filterUAESP = document.getElementById('layer-uaesp');
        const filterParques = document.getElementById('layer-parques');
        const filterAgua = document.getElementById('layer-agua');
        const filterJAC = document.getElementById('layer-jac');

        if(filterUAESP) {
            filterUAESP.addEventListener('change', (e) => {
                if(e.target.checked) map.addLayer(layerUAESP);
                else map.removeLayer(layerUAESP);
            });
        }
        if(filterParques) {
            filterParques.addEventListener('change', (e) => {
                if(e.target.checked) map.addLayer(layerParques);
                else map.removeLayer(layerParques);
            });
        }
        if(filterAgua) {
            filterAgua.addEventListener('change', (e) => {
                if(e.target.checked) map.addLayer(layerAgua);
                else map.removeLayer(layerAgua);
            });
        }
        if(filterJAC) {
            filterJAC.addEventListener('change', (e) => {
                if(e.target.checked) map.addLayer(layerJAC);
                else map.removeLayer(layerJAC);
            });
        }
    }
});
