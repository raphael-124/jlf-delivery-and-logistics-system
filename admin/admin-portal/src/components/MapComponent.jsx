import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// Define custom icons for drivers and hubs to match brand colors
const HUB_ICON = L.divIcon({
  html: `<div class="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center border-2 border-white shadow-lg"><span class="material-symbols-outlined !text-sm">garage</span></div>`,
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const ACTIVE_DRIVER_ICON = L.divIcon({
  html: `<div class="w-7 h-7 rounded-full bg-secondary-container text-on-primary flex items-center justify-center border-2 border-white shadow-lg animate-pulse"><span class="material-symbols-outlined !text-[12px]">local_shipping</span></div>`,
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

const IDLE_DRIVER_ICON = L.divIcon({
  html: `<div class="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center border-2 border-white shadow-lg"><span class="material-symbols-outlined !text-[12px]">person</span></div>`,
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

// Center around Osogbo, Nigeria (hub location)
const OSOGBO_COORDS = [7.7827, 4.5613];

export default function MapComponent({ drivers = [], showHub = true, focusCoords = null }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize leaflet map
    const map = L.map(mapContainerRef.current, {
      center: focusCoords || OSOGBO_COORDS,
      zoom: 13,
      zoomControl: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Tile Layer: OpenStreetMap tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CartoDB'
    }).addTo(map);

    mapRef.current = map;

    // Add Osogbo Hub Boundary circle
    if (showHub) {
      L.circle(OSOGBO_COORDS, {
        color: '#1a3c6b',
        fillColor: '#1a3c6b',
        fillOpacity: 0.05,
        radius: 4000
      }).addTo(map);

      L.marker(OSOGBO_COORDS, { icon: HUB_ICON })
        .addTo(map)
        .bindPopup('<b>JLF Logistics Hub</b><br>Osogbo main distribution warehouse.');
    }

    return () => {
      map.remove();
    };
  }, []);

  // Update drivers markers dynamically
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear previous markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Add new markers
    drivers.forEach((driver) => {
      if (!driver.coords) return;
      
      const icon = driver.status === 'active' ? ACTIVE_DRIVER_ICON : IDLE_DRIVER_ICON;
      const marker = L.marker(driver.coords, { icon })
        .addTo(mapRef.current)
        .bindPopup(`
          <div class="p-1">
            <h4 class="font-bold text-sm text-primary">${driver.name}</h4>
            <p class="text-xs text-on-surface-variant font-medium">Vehicle: ${driver.vehicle}</p>
            <p class="text-xs text-on-surface-variant font-medium mt-1">Status: 
              <span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                driver.status === 'active' ? 'bg-secondary-container/20 text-secondary' : 'bg-primary-container/20 text-primary'
              }">${driver.status.toUpperCase()}</span>
            </p>
          </div>
        `);
      
      markersRef.current.push(marker);
    });
  }, [drivers]);

  // Adjust center on focus coordinate changes
  useEffect(() => {
    if (mapRef.current && focusCoords) {
      mapRef.current.setView(focusCoords, 14, { animate: true });
    }
  }, [focusCoords]);

  return (
    <div className="w-full h-full relative">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
