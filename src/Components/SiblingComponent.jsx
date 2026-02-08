import { useState } from 'react';

const SiblingComponent = () => {
  const [text, setText] = useState('Hello');

  const changeText = () => {
    setText('Redev');
  };

  return (
    <>
      <p>{text}</p>
      <button onClick={changeText}>Изменить текст на Redev</button>
    </>
  );
};

export default SiblingComponent;
