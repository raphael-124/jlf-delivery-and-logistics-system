import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function InteractiveMap({ center = [7.7826, 4.5473], zoom = 14, markers = [], route = null }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Reset map container instance if it already exists
    if (mapInstance.current) {
      mapInstance.current.remove();
    }

    // Initialize leaflet map
    mapInstance.current = L.map(mapRef.current, {
      center: center,
      zoom: zoom,
      zoomControl: false, // Suppress default controls for a clean UI
      attributionControl: false
    });

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(mapInstance.current);

    // Custom DivIcon utilizing Material Symbols and dynamic colors
    const createSvgIcon = (color, iconName) => {
      return L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="display: flex; flex-direction: column; align-items: center; filter: drop-shadow(0px 4px 10px rgba(26,60,107,0.2));">
            <div style="background-color: ${color}; color: white; border-radius: 9999px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border: 2px solid white;">
              <span class="material-symbols-outlined" style="font-size: 20px; font-variation-settings: 'FILL' 1; display: inline-block; vertical-align: middle;">${iconName}</span>
            </div>
            <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid ${color}; margin-top: -2px;"></div>
          </div>
        `,
        iconSize: [36, 42],
        iconAnchor: [18, 42]
      });
    };

    // Add custom markers
    markers.forEach((m) => {
      if (m.position && m.position.length === 2) {
        const icon = createSvgIcon(m.color || '#fc820c', m.icon || 'location_on');
        L.marker(m.position, { icon }).addTo(mapInstance.current);
      }
    });

    // Add dotted route line if provided
    if (route && route.length > 1) {
      L.polyline(route, {
        color: '#fc820c',
        weight: 4,
        opacity: 0.8,
        dashArray: '6, 12'
      }).addTo(mapInstance.current);
    }

    // Resize handler
    const resizeObserver = new ResizeObserver(() => {
      if (mapInstance.current) {
        mapInstance.current.invalidateSize();
      }
    });
    resizeObserver.observe(mapRef.current);

    return () => {
      resizeObserver.disconnect();
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [center, zoom, markers, route]);

  return <div ref={mapRef} className="w-full h-full relative z-0" />;
}

export default InteractiveMap;
