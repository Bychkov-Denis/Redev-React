import { memo } from 'react';

const TaskItem = ({ title }) => {
  console.log('Rerendder TaskItem');

  return <li>{title}</li>;
};

export default memo(TaskItem);
