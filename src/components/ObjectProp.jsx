const ObjectProp = ({ address: { city, street, house } }) => {
  return (
    <div>
      <p>My address:</p>
      <p>City: {city}</p>
      <p>Street: {street}</p>
      <p>house: {house}</p>
    </div>
  );
};

export default ObjectProp;
