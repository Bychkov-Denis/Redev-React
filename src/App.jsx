import { useEffect, useState } from 'react';
import './App.css';
import Controls from './components/Controls';
import DogGallery from './components/DogGallery';
import UpdateCounter from './components/UpdateCounter';

export default function App() {
  const [dogs, setDogs] = useState([]);
  const [countOfDogs, setCountOfDogs] = useState(3);
  const [updateCount, setUpdateCount] = useState(0);
  const [breeds, setBreeds] = useState([]);
  const [selectedBreed, setSelectedBreed] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const getBreeds = async () => {
      try {
        const response = await fetch('https://dog.ceo/api/breeds/list/all');
        const data = await response.json();
        const breedList = Object.keys(data.message);
        setBreeds(['all', ...breedList]);
      } catch (error) {
        setError('Не удалось загрузить список пород собак');
        console.log(error.message);
      }
    };

    getBreeds();
  }, []);

  const fetchDogs = async () => {
    setLoading(true);
    setError(null);

    try {
      let url;
      if (selectedBreed === 'all') {
        url = `https://dog.ceo/api/breeds/image/random/${countOfDogs}`;
      } else {
        url = `https://dog.ceo/api/breed/${selectedBreed}/images/random/${countOfDogs}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'success') {
        setDogs(data.message);
        if (!isInitialLoad) {
          setUpdateCount(prev => prev + 1);
        }
      } else {
        throw new Error('Не удалось загрузить картинки');
      }
    } catch (err) {
      setError('Ошибка при загрузке картинок. Попробуйте еще раз.');
      console.error(err);
    } finally {
      setLoading(false);
      setIsInitialLoad(false);
    }
  };

  useEffect(() => {
    fetchDogs();
  }, []);

  useEffect(() => {
    fetchDogs();
  }, [selectedBreed]);

  const handleCountChange = newCountOfDogs => {
    setCountOfDogs(newCountOfDogs);
  };

  const handleBreedChange = breed => {
    setSelectedBreed(breed);
  };

  const handleRefresh = () => {
    fetchDogs();
  };

  return (
    <div className="wrapper">
      <h1>🐕 Галерея собак</h1>

      {error && <div className="error">{error}</div>}

      <Controls
        countOfDogs={countOfDogs}
        onCountChange={handleCountChange}
        onRefresh={handleRefresh}
        breeds={breeds}
        selectedBreed={selectedBreed}
        onBreedChange={handleBreedChange}
      />

      <UpdateCounter updateCount={updateCount} />

      {loading ? (
        <div className="loading">Загрузка...</div>
      ) : (
        <DogGallery dogs={dogs} />
      )}
    </div>
  );
}
