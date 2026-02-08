import { useState } from 'react';

const Task4 = () => {
  const [color, setColor] = useState('black');

  const handleClick = () => {
    setColor(color === 'black' ? 'teal' : 'black');
  };

  const styles = {
    color: color,
    fontSize: '30px',
  };

  return (
    <>
      <button onClick={handleClick}>Сменить цвет</button>
      <p style={styles}>Этот текст может быть чёрным или зелёным</p>
    </>
  );
};

export default Task4;
