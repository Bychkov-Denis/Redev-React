import { useState } from 'react';
import ChildComponent from './ChildComponent';
import SiblingComponent from './SiblingComponent';

const ParentComponent = () => {
  const [counter, setCounter] = useState(0);

  const increment = () => {
    setCounter(counter => counter + 1);
  };

  const decrement = () => {
    if (counter > 1) {
      setCounter(counter => counter - 1);
    } else {
      alert('Значение счётчика не может быть равным нулю или меньше нуля');
    }
  };

  const reset = () => {
    setCounter(0);
  };

  const getRandomNumber = (min, max) => {
    let rand = min + Math.random() * (max + 1 - min);
    return Math.floor(rand);
  };

  const setRandomNumber = () => {
    setCounter(getRandomNumber(1, 10));
  };

  return (
    <>
      <p>{counter}</p>
      <button onClick={increment}>Увеличить на 1</button>
      <button onClick={decrement}>Уменьшить на 1</button>
      <button onClick={reset}>Сбросить</button>
      <button onClick={setRandomNumber}>Случайное значение от 1 до 10</button>
      <ChildComponent name="Alex" count={counter} />
      <SiblingComponent />
    </>
  );
};

export default ParentComponent;
