import { useRef, useState } from 'react';
import './App.css';
import List from './components/List.jsx';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: crypto.randomUUID(), title: 'Купить хлеб' },
    { id: crypto.randomUUID(), title: 'Погулять с собакой' },
    { id: crypto.randomUUID(), title: 'Сходить в зал' },
    { id: crypto.randomUUID(), title: 'Приготовить ужин' },
    { id: crypto.randomUUID(), title: 'Сделать задание в Redev' },
  ]);
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  const changeTaskTitle = taskId => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        taskId === task.id ? { ...task, title: '!!!' + task.title } : task,
      ),
    );
  };

  const addNewTask = event => {
    if (event.key == 'Enter') {
      const inputValue = event.target.value.trim();

      if (inputValue) {
        const newTask = {
          id: crypto.randomUUID(),
          title: inputValue,
        };

        setTasks(prevTasks => [...prevTasks, newTask]);
        event.target.value = '';
      } else {
        alert('Имя задачи не может быть пустым');
      }
    }
  };

  return (
    <>
      <input onKeyPress={addNewTask} ref={inputRef} type="text" />
      <button onClick={focusInput}>"Фокус" на инпуте</button>
      <List tasks={tasks} changeTaskTitle={changeTaskTitle} />
    </>
  );
}
