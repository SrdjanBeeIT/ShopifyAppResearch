import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = "YOUR_MAPBOX_ACCESS_TOKEN";

interface Store {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  address: string;
}

interface Props {
  stores: Store[];
}

export function MapComponent({ stores }: Props) {
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: mapContainer.current!,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [stores[0]?.longitude || 16.37, stores[0]?.latitude || 48.21], // fallback na Beč
      zoom: 10,
    });

    stores.forEach((store) => {
      new mapboxgl.Marker()
        .setLngLat([store.longitude, store.latitude])
        .setPopup(new mapboxgl.Popup().setText(store.name))
        .addTo(map);
    });

    return () => map.remove();
  }, [stores]);

  return <div ref={mapContainer} style={{ height: "600px", width: "100%" }} />;
}
