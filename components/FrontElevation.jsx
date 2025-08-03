import React from "react";
import { useNavigate } from "react-router-dom";
import "/components/FrontElevation.css";

const frontElevations = [
    {
      imgSrc: "/src/assets/images/frontE1.jpg",
      price: "Rs. 7,500,000",
      type: "Plots",
      status: "For Sale",
      areaUnit: "Marla",
      areaSize: "5",
    },
    {
      imgSrc: "/src/assets/images/frontE2.jpg",
      price: "Rs. 8,200,000",
      type: "Houses",
      status: "Sold",
      areaUnit: "Kanal",
      areaSize: "10",
    },
    {
      imgSrc: "/src/assets/images/frontE3.jpg",
      price: "Rs. 6,900,000",
      type: "Apartments",
      status: "For Rent",
      areaUnit: "Square Feet",
      areaSize: "1200",
    },
    {
      imgSrc: "/src/assets/images/frontE1.jpg",
      price: "Rs. 9,300,000",
      type: "Villas",
      status: "For Sale",
      areaUnit: "Marla",
      areaSize: "8",
    },
  ];
  
const FrontElevation = () => {
  const navigate = useNavigate();

  const handleMoreDetails = (elevation) => {
    navigate("/details", { state: { property: elevation } });
  };

  return (
    <section className="front-elevation-container">
      <h2 className="title">Front Elevation Designs</h2>
      <div className="grid-container">
        {frontElevations.map((elevation, index) => (
          <div key={index} className="elevation-card">
            <img src={elevation.imgSrc} alt={`Elevation ${index + 1}`} />
            <div className="property-details">
              <div className="detail-row">
                <span className="detail-label">Price:</span> {elevation.price}
                <span className="detail-label">Status:</span> {elevation.status}
              </div>
              <div className="detail-row">
                <span className="detail-label">Type:</span> {elevation.type}
                <span className="detail-label">Area Unit:</span> {elevation.areaUnit}
              </div>
              <div className="detail-row">
                <span className="detail-label">Area Size:</span> {elevation.areaSize}
              </div>
              <button className="detailsButton" onClick={() => handleMoreDetails(elevation)}>More details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FrontElevation;
