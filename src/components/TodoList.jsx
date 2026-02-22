import { useState } from 'react';
import TaskItem from './TaskItem';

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
          <TaskItem title={task} key={index} />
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
