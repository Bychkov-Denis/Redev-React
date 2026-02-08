import { useState } from 'react';

const TodoList = () => {
  const [tasks, setTasks] = useState(['Купить хлеб', 'Погулять с собакой']);

  const addTask = () => {
    const newTask = prompt('Введите текст задачи');
    setTasks([...tasks, newTask]);
  };

  const deleteLastTask = () => {
    setTasks(tasks => tasks.slice(0, -1));
  };

  return (
    <div className="container">
      <h2>Список задач</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
      <div className="todolist__btns">
        <button onClick={addTask}>Добавить задачу</button>
        <button onClick={deleteLastTask}>Удалить последнюю задачу</button>
      </div>
    </div>
  );
};

export default TodoList;
