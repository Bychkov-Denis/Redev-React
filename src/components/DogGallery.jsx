const DogGallery = ({ dogs }) => {
  if (!dogs || dogs.length === 0) {
    return <p className="no-images">Нет картинок для отображения</p>;
  }

  return (
    <div className="gallery">
      {dogs.map((dog, index) => (
        <div key={index} className="gallery-item">
          <img src={dog} alt={`Собака ${index + 1}`} loading="lazy" />
        </div>
      ))}
    </div>
  );
};

export default DogGallery;
