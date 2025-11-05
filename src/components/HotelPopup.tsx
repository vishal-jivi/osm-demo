import React from "react";
import type { Hotel } from "../services/osmApi";
import { Star, MapPin, Clock, Users } from "lucide-react";

interface HotelPopupProps {
  hotel: Hotel;
  onViewDetails: () => void;
}

const HotelPopup: React.FC<HotelPopupProps> = ({ hotel, onViewDetails }) => {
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

  return (
    <div
      style={{
        minWidth: "240px",
        backgroundColor: "#fff",
        borderRadius: "0.5rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(to right, #4ECDC4, #556270)",
          padding: "1rem",
          color: "#fff",
        }}
      >
        <h3
          style={{
            fontSize: "1.125rem",
            fontWeight: "bold",
            marginBottom: "0.25rem",
          }}
        >
          {hotel.name}
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
            marginBottom: "0.5rem",
          }}
        >
          {renderStars(hotel.stars)}
          {hotel.stars && (
            <span style={{ fontSize: "0.875rem", fontWeight: "medium" }}>
              {hotel.stars} Star
            </span>
          )}
        </div>
        {hotel.rooms && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
              fontSize: "0.875rem",
              color: "#666",
              opacity: 0.9,
            }}
          >
            <Users size={14} />
            <span>{hotel.rooms} Rooms</span>
          </div>
        )}
      </div>

      <div style={{ padding: "1rem", color: "#444" }}>
        {hotel.address && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              flexDirection: "column",
              width: "100%",
            }}
          >
            <MapPin size={16} style={{ color: "#4ECDC4" }} />
            <p style={{ color: "#444", wordWrap: "normal" }}>{hotel.address}</p>
          </div>
        )}

        {hotel.openingHours && (
          <div
            style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}
          >
            <Clock size={16} style={{ color: "#4ECDC4" }} />
            <div style={{ fontSize: "0.875rem", color: "#666" }}>
              <p style={{ fontWeight: "medium" }}>Opening Hours</p>
              <p style={{ color: "#444", whiteSpace: "pre-line" }}>
                {hotel.openingHours}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          backgroundColor: "#f9f9f9",
          padding: "0.75rem",
          borderTop: "1px solid #e5e5e5",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <button
          onClick={onViewDetails}
          style={{
            width: "50%",
            backgroundColor: "#4ECDC4",
            color: "#fff",
            fontWeight: "medium",
            padding: "0.5rem",
            borderRadius: "0.375rem",
            transition: "background-color 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            alignSelf: "center",
            marginLeft: "30px",
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default HotelPopup;
