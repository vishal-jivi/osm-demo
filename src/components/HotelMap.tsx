/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Hotel } from "../services/osmApi";
import { osmApiService } from "../services/osmApi";
import HotelPopup from "./HotelPopup";
import HotelDetailsDrawer from "./HotelDetailsDrawer";
import { MapPin, Loader2 } from "lucide-react";

const createHotelIcon = () => {
  return L.divIcon({
    className: "custom-hotel-marker",
    html: `
      <div style="
        background-color: #4ECDC4;
        width: 30px;
        height: 30px;
        border-radius: 50% 50% 50% 0;
        border: 2px solid white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 12px;
        transform: rotate(-45deg);
      ">
        <span style="transform: rotate(45deg);">★</span>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30],
  });
};

const MapController: React.FC<{ hotels: Hotel[]; selectedHotel?: Hotel }> = ({
  hotels,
  selectedHotel,
}) => {
  const map = useMap();

  useEffect(() => {
    if (selectedHotel) {
      map.setView([selectedHotel.lat, selectedHotel.lon], 16);
    } else if (hotels.length > 0) {
      const bounds = L.latLngBounds(
        hotels.map((hotel) => [hotel.lat, hotel.lon])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, hotels, selectedHotel]);

  return null;
};

interface HotelMapProps {
  className?: string;
}

const HotelMap: React.FC<HotelMapProps> = ({ className = "" }) => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | undefined>();
  const [drawerHotel, setDrawerHotel] = useState<Hotel | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Fetch hotels on component mount
  useEffect(() => {
    console.log("HotelMap component mounted, fetching hotels...");
    fetchHotels();
  }, []);

  const fetchHotels = useCallback(async () => {
    try {
      setLoading(true);
      console.log("Loading hotel data...");
      const hotelData = await osmApiService.fetchChennaiHotels();
      console.log("Loaded hotels:", hotelData.length);

      setHotels(hotelData);
    } catch (err) {
      console.error("Error fetching hotels:", err);
      const sampleData = osmApiService.getSampleHotels();
      setHotels(sampleData);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleHotelClick = useCallback((hotel: Hotel) => {
    setSelectedHotel(hotel);
  }, []);

  const handleViewDetails = useCallback((hotel: Hotel) => {
    console.log("Viewing details for hotel:", hotel);
    setDrawerHotel(hotel);
    setIsDrawerOpen(true);
    console.log(
      "After setting state - isDrawerOpen:",
      true,
      "hotel:",
      hotel.name
    );
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    setDrawerHotel(null);
  }, []);

  if (loading) {
    return (
      <div className={`flex items-center justify-center h-96 ${className}`}>
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading hotels in Chennai...</p>
        </div>
      </div>
    );
  }

  if (!hotels || hotels.length === 0) {
    return (
      <div className={`flex items-center justify-center h-96 ${className}`}>
        <div className="text-center">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No hotels available</p>
        </div>
      </div>
    );
  }

  console.log("Rendering map with", hotels.length, "hotels");

  return (
    <>

      <div
        style={{ height: "100vh", width: "100%", display: 'flex', flexDirection: 'column', zIndex: 10, position: 'relative'}}
      >
      <HotelDetailsDrawer
        hotel={drawerHotel}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
      />
        <div className="flex-1" style={{ height: "calc(100vh)" }}>
          <MapContainer
            center={[13.0827, 80.2707]} // Chennai coordinates
            zoom={12}
            className="w-full h-full"
            zoomControl={true}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              maxZoom={19}
            />

            <MapController hotels={hotels} selectedHotel={selectedHotel} />

            {hotels.map((hotel) => (
              <Marker
                key={hotel.id}
                position={[hotel.lat, hotel.lon]}
                icon={createHotelIcon()}
                eventHandlers={{
                  click: () => handleHotelClick(hotel),
                }}
              >
                <Popup maxWidth={350} className="hotel-popup">
                  <HotelPopup
                    hotel={hotel}
                    onViewDetails={() => handleViewDetails(hotel)}
                  />
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
      
    </>
  );
};

export default HotelMap;
