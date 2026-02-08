import { useState } from 'react';

const Task3 = () => {
  const [text, setText] = useState('');

  const handleInput = event => {
    setText(event.target.value);
  };

  return (
    <>
      <input type="text" onChange={handleInput} value={text} />
      <p>{text}</p>
    </>
  );
};

export default Task3;
