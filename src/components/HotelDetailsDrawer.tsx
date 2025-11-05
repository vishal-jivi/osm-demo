import React from "react";
import type { Hotel } from "../services/osmApi";
import { X, Star, Wifi, Car, Coffee, Dumbbell, Wine, MapPin } from "lucide-react";

interface HotelDetailsDrawerProps {
  hotel: Hotel | null;
  isOpen: boolean;
  onClose: () => void;
}

const HotelDetailsDrawer: React.FC<HotelDetailsDrawerProps> = ({
  hotel,
  isOpen,
  onClose,
}) => {
  const renderStars = (rating: number = 0) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }
      />
    ));
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "wifi":
        return <Wifi size={16} className="text-green-600" />;
      case "parking":
        return <Car size={16} className="text-blue-600" />;
      case "restaurant":
        return <Coffee size={16} className="text-orange-600" />;
      case "swimmingPool":
        return <Dumbbell size={16} className="text-cyan-600" />;
      case "bar":
        return <Wine size={16} className="text-purple-600" />;
      default:
        return null;
    }
  };

  const amenities = hotel
    ? [
        { key: "wifi", label: "WiFi", available: hotel.wifi },
        { key: "parking", label: "Parking", available: hotel.parking },
        { key: "restaurant", label: "Restaurant", available: hotel.restaurant },
        { key: "swimmingPool", label: "Pool", available: hotel.swimmingPool },
        { key: "bar", label: "Bar", available: hotel.bar },
      ].filter((amenity) => amenity.available !== false)
    : [];

  console.log("Drawer state:", isOpen, hotel);

  if (!isOpen) {
    console.log("Drawer should be visible!");
    return null;
  }

    const openInGoogleMaps = () => {
    if (hotel?.lat && hotel?.lon) {
      const url = `https://www.google.com/maps?q=${hotel.lat},${hotel.lon}`;
      window.open(url, "_blank");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 10,
        left: 0,
        height: "90vh",
        width: "30%",
        zIndex: 9999,
        backgroundColor: "white",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        borderRadius: "20px",
        display: "flex",
        flexDirection: "column",
        transform: isOpen ? "translateX(0)" : "translateX(-105%)",
        transition: "transform 0.3s ease-in-out",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.5rem",
          borderBottom: "1px solid #e5e5e5",
        }}
      >
        <h2 className="text-xl font-semibold text-gray-800">Hotel Details</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X size={20} className="text-gray-600" />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem" }}>
        <div>
          <h3 style={{ fontSize: "1.5rem", fontWeight: "semibold", color: "#333", marginBottom: "0.5rem" }}>
            {hotel?.name || "Hotel Name"}
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            {renderStars(hotel?.stars || 0)}
            {hotel?.stars && (
              <span style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#666" }}>
                {hotel?.stars} Star Hotel
              </span>
            )}
          </div>

          <p style={{ fontSize: "0.875rem", lineHeight: "1.6", color: "#666", marginBottom: "1rem" }}>
            Experience comfort and luxury at {hotel?.name || "this hotel"}, 
            featuring world-class amenities, modern interiors, and a prime location 
            near top attractions. Ideal for both leisure and business stays.
          </p>
        </div>

        {hotel?.address && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>📍 Address</p>
              <p style={{ fontSize: "0.875rem", lineHeight: "1.4", color: "#666" }}>
                {hotel.address}
              </p>
            </div>
            {hotel?.lat && hotel?.lon && (
              <button
                onClick={openInGoogleMaps}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.5rem 1rem",
                  fontSize: "0.875rem",
                  fontWeight: "medium",
                  color: "white",
                  backgroundColor: "#4ECDC4",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "background-color 0.3s ease",
                }}
              >
                <MapPin size={16} /> Open in Google Maps
              </button>
            )}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.5rem" }}>
          {hotel?.phone && (
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>📞 Phone</p>
              <a
                href={`tel:${hotel.phone}`}
                style={{ fontSize: "0.875rem", color: "#4ECDC4", textDecoration: "none" }}  
              >
                {hotel.phone}
              </a>
            </div>
          )}

          {hotel?.email && (
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>✉️ Email</p>
              <a
                href={`mailto:${hotel.email}`}
                style={{ fontSize: "0.875rem", color: "#4ECDC4", textDecoration: "none" }}  
              >
                {hotel.email}
              </a>
            </div>
          )}

          {hotel?.website && (
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>🌐 Website</p>
              <a
                href={hotel.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.875rem", color: "#4ECDC4", textDecoration: "none" }}  
              >
                Visit Website
              </a>
            </div>
          )}

          {hotel?.openingHours && (
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>🕒 Opening Hours</p>
              <p style={{ fontSize: "0.875rem", lineHeight: "1.4", color: "#666", whiteSpace: "pre-line" }}>
                {hotel.openingHours}
              </p>
            </div>
          )}
        </div>

        {amenities.length > 0 && (
          <div>
            <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.5rem" }}>✨ Amenities</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {amenities.map((amenity) => (
                <div
                  key={amenity.key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.5rem 1rem",
                    fontSize: "0.875rem",
                    fontWeight: "medium",
                    color: "#444",
                    backgroundColor: "#F7F7F7",
                    borderRadius: "12px",
                    cursor: "pointer",
                    transition: "background-color 0.3s ease",
                  }}
                >
                  {getAmenityIcon(amenity.key)}
                  <span>{amenity.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {hotel?.wheelchairAccessible !== undefined && (
          <div>
            <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>♿ Accessibility</p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem" }}>
              <div
                style={{
                  width: "0.75rem",
                  height: "0.75rem",
                  borderRadius: "50%",
                  backgroundColor: hotel.wheelchairAccessible ? "#4ECDC4" : "#FF6B6B",
                }}
              ></div>
              <span
                className={
                  hotel.wheelchairAccessible
                    ? "text-green-700"
                    : "text-red-700"
                }
              >
                {hotel.wheelchairAccessible
                  ? "Wheelchair Accessible"
                  : "Not Wheelchair Accessible"}
              </span>
            </div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.5rem" }}>
          {hotel?.rooms && (
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>🛏️ Rooms</p>
              <p style={{ fontSize: "0.875rem", color: "#666" }}>{hotel.rooms} Rooms</p>
            </div>
          )}

          {hotel?.lat && hotel?.lon && (
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: "medium", color: "#444", marginBottom: "0.25rem" }}>📍 Coordinates</p>
              <p style={{ fontSize: "0.75rem", color: "#666" }}>
                {hotel.lat.toFixed(6)}, {hotel.lon.toFixed(6)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotelDetailsDrawer;
