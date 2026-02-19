import { memo } from 'react';

const CounterButton = ({ count, incrementCount }) => {
  console.log('render CounterButton');

  return (
    <div>
      <p>Значение счётчика: {count}</p>
      <button onClick={incrementCount}>Увеличить значение счётчка на 1</button>
    </div>
  );
};

export default memo(CounterButton);
