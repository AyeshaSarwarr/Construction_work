import { useLocation } from "react-router-dom";

const PropertyDetails = () => {
  const location = useLocation();
  const property = location.state?.property; // Get the passed data

  if (!property) {
    return <h2>No property details available</h2>;
  }

  return (
    <div>
      <h2>Property Details</h2>
      <img src={property.imgSrc} alt="Property" style={{ width: "300px" }} />
      <p><strong>Price:</strong> {property.price}</p>
      <p><strong>Status:</strong> {property.status}</p>
      <p><strong>Type:</strong> {property.type}</p>
      <p><strong>Area Unit:</strong> {property.areaUnit}</p>
      <p><strong>Area Size:</strong> {property.areaSize}</p>
    </div>
  );
};

export default PropertyDetails;
