const Controls = props => {
  const {
    countOfDogs,
    onCountChange,
    onRefresh,
    breeds,
    selectedBreed,
    onBreedChange,
  } = props;

  const handleCountInput = e => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= 50) {
      onCountChange(value);
    }
  };

  return (
    <div className="controls">
      <div className="control-group">
        <label htmlFor="breed-select">Порода:</label>
        <select
          id="breed-select"
          value={selectedBreed}
          onChange={e => onBreedChange(e.target.value)}
        >
          {breeds.map(breed => (
            <option key={breed} value={breed}>
              {breed === 'all' ? 'Все породы' : breed}
            </option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="count-input">Количество (1-50):</label>
        <input
          id="count-input"
          type="number"
          min="1"
          max="50"
          value={countOfDogs}
          onChange={handleCountInput}
        />
      </div>

      <button onClick={onRefresh} className="refresh-btn">
        🔄 Обновить
      </button>
    </div>
  );
};

export default Controls;
