import { useEffect, useRef, useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { business } from '@/lib/business';
type MapsApi = { maps: { Map: new (node: HTMLElement, options: object) => object; Marker: new (options: object) => object } };
declare global { interface Window { google?: MapsApi; initDuploMap?: () => void; } }
let mapReady: Promise<void> | undefined;
function loadMap() {
  if (mapReady) return mapReady;
  mapReady = new Promise<void>((resolve, reject) => {
    if (window.google?.maps.Map) { resolve(); return; }
    window.initDuploMap = () => resolve();
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY']}&loading=async&callback=initDuploMap&channel=${import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID']}&language=pt&region=PT`;
    script.async = true; script.onerror = () => { mapReady = undefined; reject(new Error('Map unavailable')); }; document.head.append(script);
  });
  return mapReady;
}
export function LocationMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    loadMap().then(() => {
      if (cancelled || !ref.current || !window.google) return;
      const position = { lat: business.lat, lng: business.lng };
      const map = new window.google.maps.Map(ref.current, { center: position, zoom: 16, clickableIcons: false, mapTypeControl: false, streetViewControl: false, fullscreenControl: true });
      new window.google.maps.Marker({ map, position, title: business.name });
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [enabled]);
  return <div className="location-map">{enabled && !failed ? <div ref={ref} className="map-canvas" /> : <div className="map-consent"><MapPin size={40} /><h3>Aqui, no Laranjeiro.</h3><p>{business.address}<br />{business.locality}</p><Button variant="brand" onClick={() => { setFailed(false); setEnabled(true); }}>Mostrar mapa<ArrowUpRight /></Button><small>{failed ? 'Não foi possível carregar o mapa. Use «Como chegar».' : 'Ao abrir, aceita a ligação ao Google Maps.'}</small></div>}</div>;
}
