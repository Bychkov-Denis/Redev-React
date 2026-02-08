import { useState } from 'react';

const Task1 = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count => count + 1);
  };

  return (
    <>
      <button onClick={increment}>Увеличить</button>
      <p>{count}</p>
    </>
  );
};

export default Task1;
