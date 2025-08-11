import Leaflet from 'leaflet';                    // Leaflet-Bibliothek importieren
import 'leaflet/dist/leaflet.css';                 // Leaflet-CSS importieren

const WBS = [52.457131, 13.54007];                // Koordinaten (Lat, Lon) von WBS Coding School

// Karte im div mit id="map" erstellen, mit Start-Zoom 13
const map = Leaflet.map('map').setView(WBS, 13);

// Standard-Marker-Icon hat Probleme, deshalb eigenes Icon erstellen
const markerIcon = Leaflet.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconAnchor: [10, 20]
});

// Marker bei WBS Position auf Karte setzen
Leaflet.marker(WBS, { icon: markerIcon }).addTo(map);

// Karten-Kacheln (Tiles) von OpenStreetMap einfügen (Grafiken der Karte)
Leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://google.com" target="_blank">Google</a>'
}).addTo(map);