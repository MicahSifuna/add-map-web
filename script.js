let map = L.map("map").setView([-1.2832502920080462, 36.82802211026745], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

L.marker([-1.2832502920080462, 36.82802211026745])
  .addTo(map)
  .bindPopup("Business Plaza.")
  .openPopup();

//////////////////////////////////////GET REACT CODE HERE///////////////////////////////////////////////

// "use client";

// import React from "react";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import { LatLngExpression } from "leaflet";
// import "leaflet/dist/leaflet.css";

// import L from "leaflet";

// delete (L.Icon.Default.prototype as any)._getIconUrl;

// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
//   iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// });

// const LeafletMap = () => {
//   const position: LatLngExpression = [-1.2832502920080462, 36.82802211026745];
//   return (
//     <div>
//       <MapContainer
//         center={position}
//         zoom={16}
//         scrollWheelZoom={true}
//         style={{ margin: "30px", height: "70vh" }}
//       >
//         <TileLayer
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />
//         <Marker position={position}>
//           <Popup>Business Plaza.</Popup>
//         </Marker>
//       </MapContainer>
//     </div>
//   );
// };

// export default LeafletMap;
