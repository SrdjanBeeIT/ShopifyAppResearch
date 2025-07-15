// app/components/ClientMap.tsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import "leaflet/dist/leaflet.css";

// FIX za marker ikonice
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

type Store = {
  id: string;
  name: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
};

export default function ClientMap({ stores }: { stores: Store[] }) {
  return (
    <MapContainer center={[44.7866, 20.4489]} zoom={7} style={{ height: "100vh", width: "100%" }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      />
      {stores.map((store) => (
        <Marker key={store.id} position={[store.latitude, store.longitude]}>
          <Popup>
            <strong>{store.name}</strong>
            <br />
            {store.address}, {store.city}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
