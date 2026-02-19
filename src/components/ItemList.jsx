import { memo } from 'react';

const ItemList = ({ filteredTasks }) => {
  console.log('render ItemList');

  return (
    <ul>
      {filteredTasks.map(task => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
};

export default memo(ItemList);
