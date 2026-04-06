"use client"; // this must be a client component

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const redIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const ContactMap = () => {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current) return; // prevent double initialization

    const map = L.map("contact-map", {
      center: [23.6136, 58.5933],
      zoom: 16,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    L.marker([23.6136, 58.5933], { icon: redIcon })
      .addTo(map)
      .bindPopup(
        `<b>Ministry of Commerce & Industry</b><br/><a href="https://maps.app.goo.gl/13E9QMXY7q8r7tbw7" target="_blank">View in Google Maps</a>`
      );
  }, []);

  return <div id="contact-map" className="w-full h-[20rem] md:h-[22rem] rounded-md" />;
};

export default ContactMap;
