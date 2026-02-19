const List = ({ tasks, changeTaskTitle }) => {
  return (
    <>
      {tasks.map(task => {
        return (
          <li key={task.id}>
            <p>{task.title}</p>
            <button onClick={() => changeTaskTitle(task.id)}>
              Изменить заголовок
            </button>
          </li>
        );
      })}
    </>
  );
};

export default List;
