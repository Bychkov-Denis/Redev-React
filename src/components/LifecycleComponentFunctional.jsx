import { useEffect, useState } from 'react';

const LifecycleComponentFunctional = () => {
  const [count, setCount] = useState(1);
  const [tasks, setTasks] = useState([]);

  const getTasks = async () => {
    const options = {
      headers: {
        'Content-Type': 'application/json',
        authorization: `Bearer ${import.meta.env.VITE_TOKEN}`,
      },
    };

    try {
      const response = await fetch(
        'https://todo-redev.herokuapp.com/api/todos',
        options,
      );

      const data = await response.json();
      console.log(data);
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTasks();
    return () => {
      console.log('Компонент был удалён из DOM-дерева');
    };
  }, []);

  useEffect(() => {
    console.log('Значение count изменилась, теперь оно равно ' + count);
  }, [count]);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  return (
    <>
      <h2>{count}</h2>
      <button onClick={increment}>Увеличить значение счётчика на 1</button>
      <ul>
        {tasks.map(({ id, title, isCompleted }) => (
          <li key={id}>
            {title}
            <input type="checkbox" checked={isCompleted} />
          </li>
        ))}
      </ul>
    </>
  );
};

export default LifecycleComponentFunctional;
