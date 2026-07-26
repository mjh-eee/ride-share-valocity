import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Driver, LocationPoint, RideStatus } from '../../types';

interface MapContainerProps {
  pickup?: LocationPoint | null;
  dropoff?: LocationPoint | null;
  driver?: Driver | null;
  routePath?: Array<[number, number]>;
  driverLocation?: { lat: number; lng: number; heading?: number } | null;
  status?: RideStatus;
  nearbyDrivers?: Driver[];
  showSurgeHeatmap?: boolean;
  onSelectLocationOnMap?: (point: LocationPoint) => void;
  className?: string;
}

export const MapContainer: React.FC<MapContainerProps> = ({
  pickup,
  dropoff,
  driver,
  routePath,
  driverLocation,
  status = 'idle',
  nearbyDrivers = [],
  showSurgeHeatmap = false,
  onSelectLocationOnMap,
  className = 'w-full h-full',
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);

  // Layer references
  const pickupMarkerRef = useRef<L.Marker | null>(null);
  const dropoffMarkerRef = useRef<L.Marker | null>(null);
  const driverMarkerRef = useRef<L.Marker | null>(null);
  const routePolylineRef = useRef<L.Polyline | null>(null);
  const nearbyMarkersRef = useRef<L.Marker[]>([]);
  const surgeCirclesRef = useRef<L.Circle[]>([]);

  // Initialize Map
  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    // Default center: San Francisco Downtown
    const defaultCenter: [number, number] = pickup
      ? [pickup.lat, pickup.lng]
      : [37.788, -122.401];

    const map = L.map(mapRef.current, {
      center: defaultCenter,
      zoom: 14,
      zoomControl: false,
      attributionControl: false,
    });

    // Dark Mode CartoDB Tile Layer for premium aesthetic
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        maxZoom: 19,
        subdomains: 'abcd',
      }
    ).addTo(map);

    leafletMapRef.current = map;

    // Click handler for location selection
    map.on('click', (e) => {
      if (onSelectLocationOnMap) {
        onSelectLocationOnMap({
          address: `Location (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`,
          lat: e.latlng.lat,
          lng: e.latlng.lng,
        });
      }
    });

    return () => {
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  // Update Pickup Marker
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    if (pickupMarkerRef.current) {
      pickupMarkerRef.current.remove();
      pickupMarkerRef.current = null;
    }

    if (pickup) {
      const pickupIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div class="relative flex items-center justify-center">
            <span class="absolute inline-flex h-8 w-8 animate-ping rounded-full bg-emerald-400/40 opacity-75"></span>
            <div class="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-emerald-500 shadow-xl text-white font-bold text-xs">
              P
            </div>
            <div class="absolute -bottom-6 whitespace-nowrap bg-zinc-900/90 text-white text-[11px] px-2 py-0.5 rounded-md border border-zinc-700/80 font-medium shadow-md">
              ${pickup.name || 'Pickup Point'}
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([pickup.lat, pickup.lng], { icon: pickupIcon }).addTo(map);
      pickupMarkerRef.current = marker;
    }
  }, [pickup]);

  // Update Dropoff Marker
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    if (dropoffMarkerRef.current) {
      dropoffMarkerRef.current.remove();
      dropoffMarkerRef.current = null;
    }

    if (dropoff) {
      const dropoffIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-blue-600 shadow-xl text-white font-bold text-xs">
              D
            </div>
            <div class="absolute -bottom-6 whitespace-nowrap bg-zinc-900/90 text-blue-400 text-[11px] px-2 py-0.5 rounded-md border border-zinc-700/80 font-medium shadow-md">
              ${dropoff.name || 'Destination'}
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([dropoff.lat, dropoff.lng], { icon: dropoffIcon }).addTo(map);
      dropoffMarkerRef.current = marker;
    }
  }, [dropoff]);

  // Update Active Driver Marker
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    if (driverMarkerRef.current) {
      driverMarkerRef.current.remove();
      driverMarkerRef.current = null;
    }

    const currentLoc = driverLocation || driver?.currentLocation;

    if (currentLoc && (status === 'driver_assigned' || status === 'driver_arriving' || status === 'trip_in_progress')) {
      const driverIcon = L.divIcon({
        className: 'custom-driver-car',
        html: `
          <div class="relative flex items-center justify-center transform transition-all duration-300">
            <div class="absolute -inset-2 bg-blue-500/30 rounded-full blur-sm animate-pulse"></div>
            <div class="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-400 bg-zinc-950 text-blue-400 shadow-2xl">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
              </svg>
            </div>
            <div class="absolute -top-7 whitespace-nowrap bg-black text-blue-300 font-bold text-[10px] tracking-wider px-2 py-0.5 rounded border border-blue-500/40 uppercase">
              ${driver?.vehicle.model || 'Velocity Car'}
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const marker = L.marker([currentLoc.lat, currentLoc.lng], { icon: driverIcon }).addTo(map);
      driverMarkerRef.current = marker;

      // Pan to driver location smoothly during live ride
      map.panTo([currentLoc.lat, currentLoc.lng], { animate: true, duration: 0.8 });
    }
  }, [driverLocation, driver, status]);

  // Update Route Polyline & Fit Bounds
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    if (routePolylineRef.current) {
      routePolylineRef.current.remove();
      routePolylineRef.current = null;
    }

    if (routePath && routePath.length > 0) {
      const polyline = L.polyline(routePath, {
        color: '#3b82f6', // Electric blue line for Sleek Interface accent
        weight: 5,
        opacity: 0.95,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      routePolylineRef.current = polyline;

      // Fit map to show full route
      const bounds = polyline.getBounds();
      map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15 });
    } else if (pickup && dropoff) {
      const bounds = L.latLngBounds([pickup.lat, pickup.lng], [dropoff.lat, dropoff.lng]);
      map.fitBounds(bounds, { padding: [60, 60] });
    }
  }, [routePath, pickup, dropoff]);

  // Render Nearby Idle Drivers on Map
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    // Clear old nearby driver markers
    nearbyMarkersRef.current.forEach((m) => m.remove());
    nearbyMarkersRef.current = [];

    if (status === 'idle' || status === 'searching') {
      nearbyDrivers.forEach((drv) => {
        const carIcon = L.divIcon({
          className: 'nearby-driver-icon',
          html: `
            <div class="relative flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
              <div class="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 shadow-md">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                </svg>
              </div>
            </div>
          `,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });

        const marker = L.marker([drv.currentLocation.lat, drv.currentLocation.lng], {
          icon: carIcon,
        }).addTo(map);

        nearbyMarkersRef.current.push(marker);
      });
    }
  }, [nearbyDrivers, status]);

  // Surge Heatmap Circles
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    surgeCirclesRef.current.forEach((c) => c.remove());
    surgeCirclesRef.current = [];

    if (showSurgeHeatmap) {
      const surgeHotspots = [
        { lat: 37.789, lng: -122.397, radius: 800, surge: '2.1x' },
        { lat: 37.792, lng: -122.406, radius: 600, surge: '1.8x' },
        { lat: 37.768, lng: -122.387, radius: 1000, surge: '2.5x' },
      ];

      surgeHotspots.forEach((spot) => {
        const circle = L.circle([spot.lat, spot.lng], {
          color: '#ef4444',
          fillColor: '#f87171',
          fillOpacity: 0.25,
          radius: spot.radius,
        }).addTo(map);

        circle.bindTooltip(`Surge Zone: ${spot.surge}`, { permanent: true, className: 'surge-tooltip' });
        surgeCirclesRef.current.push(circle);
      });
    }
  }, [showSurgeHeatmap]);

  const handleRecenter = () => {
    const map = leafletMapRef.current;
    if (!map) return;
    if (pickup) {
      map.setView([pickup.lat, pickup.lng], 14, { animate: true });
    } else {
      map.setView([37.788, -122.401], 14, { animate: true });
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Map Container Element */}
      <div ref={mapRef} className="w-full h-full z-0 bg-zinc-950" />

      {/* Recenter Button */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={handleRecenter}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-200 shadow-xl backdrop-blur-md transition hover:bg-zinc-800 hover:text-white active:scale-95"
          title="Recenter Map"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
        </button>
      </div>

      {/* Searching Drivers Overlay */}
      {status === 'searching' && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-zinc-950/40 backdrop-blur-xs pointer-events-none">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-48 w-48 rounded-full border border-amber-500/30 animate-ping"></div>
            <div className="absolute h-32 w-32 rounded-full border border-amber-400/50 animate-pulse"></div>
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-zinc-950 shadow-2xl shadow-amber-500/50">
              <svg className="w-8 h-8 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/90 px-6 py-3 shadow-2xl backdrop-blur-md">
            <p className="text-sm font-semibold text-zinc-100">Matching nearby luxury chauffeurs...</p>
            <p className="text-xs text-zinc-400 text-center mt-0.5">Contacting executive vehicles in your zone</p>
          </div>
        </div>
      )}
    </div>
  );
};
