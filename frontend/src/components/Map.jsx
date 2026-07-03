import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents
} from "react-leaflet";

import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import { getNearbyDrivers } from "../services/mapService";

// Fix marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ChangeView({ center }) {

  const map = useMap();

  useEffect(() => {
    map.setView(center, 15);
  }, [center, map]);

  return null;
}

function Routing({ pickup, destination, onRouteCalculated }) {
  const map = useMap();

  useEffect(() => {
    if (!pickup || !destination) return;

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(pickup.lat, pickup.lng),
        L.latLng(destination.lat, destination.lng),
      ],
      routeWhileDragging: false,
      draggableWaypoints: false,
      addWaypoints: false,
      show: false,
    }).addTo(map);

    routingControl.on("routesfound", function (e) {
      const route = e.routes[0];
      if (onRouteCalculated) {
        onRouteCalculated({
          distance: route.summary.totalDistance / 1000,
          duration: route.summary.totalTime / 60,
        });
      }
    });

    return () => {
      map.removeControl(routingControl);
    };
  }, [pickup, destination, map, onRouteCalculated]);

  return null;
}

function MapClickHandler({ onPickupSelect, onDestinationSelect }) {

  const [pickupSelected, setPickupSelected] = useState(false);

  useMapEvents({

    click(e) {

      if (!pickupSelected) {

        setPickupSelected(true);

        onPickupSelect(e.latlng);

      } else {

        onDestinationSelect(e.latlng);

      }

    },

  });

  return null;
}

function MapComponent({

  onPickupSelect,

  onDestinationSelect,

  pickupLocation,

  destinationLocation,

  onRouteCalculated,

}) {

  const [currentLocation, setCurrentLocation] = useState([
    17.385,
    78.4867,
  ]);
const [drivers, setDrivers] = useState([]);
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      (position) => {

        setCurrentLocation([
          position.coords.latitude,
          position.coords.longitude,
        ]);

      }

    );

  }, []);
const loadNearbyDrivers = async () => {

  try {

    const data = await getNearbyDrivers();

    setDrivers(data);

    console.log("Nearby Drivers:", data);

  } catch (error) {

    console.log(error);

  }

};
  return (

    <MapContainer
      center={currentLocation}
      zoom={15}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "10px",
      }}
    >

      <ChangeView center={currentLocation} />

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={currentLocation}>
        <Popup>Current Location</Popup>
      </Marker>

      <MapClickHandler
        onPickupSelect={onPickupSelect}
        onDestinationSelect={onDestinationSelect}
      />

      {pickupLocation && (
        <Marker position={pickupLocation}>
          <Popup>Pickup</Popup>
        </Marker>
      )}

      {destinationLocation && (
        <Marker position={destinationLocation}>
          <Popup>Destination</Popup>
        </Marker>
      )}

<Routing
  pickup={pickupLocation}
  destination={destinationLocation}
  onRouteCalculated={onRouteCalculated}
/>
{drivers.map((driver) => (

  <Marker
    key={driver.id}
    position={[
      Number(driver.latitude),
      Number(driver.longitude)
    ]}
  >
    <Popup>

      🚖 {driver.full_name}

      <br />

      {driver.vehicle_number}

    </Popup>

  </Marker>

))}
    </MapContainer>

  );

}

export default MapComponent;