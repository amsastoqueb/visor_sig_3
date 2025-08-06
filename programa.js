// Inicializar el mapa centrado en una coordenada cualquiera
const mapa = L.map('mapa').setView([4.65, -74.05], 13); // Bogotá como ejemplo

// Cargar capa base de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(mapa);

// Cargar el archivo GPX (debe estar en el mismo directorio)
const gpxRuta = new L.GPX('ruta.gpx', {
    async: true,
    marker_options: {
        startIconUrl: 'https://unpkg.com/leaflet-gpx@1.5.0/pin-icon-start.png',
        endIconUrl: 'https://unpkg.com/leaflet-gpx@1.5.0/pin-icon-end.png',
        shadowUrl: 'https://unpkg.com/leaflet-gpx@1.5.0/pin-shadow.png'
    }
}).on('loaded', function(e) {
    mapa.fitBounds(e.target.getBounds());
}).addTo(mapa);