import { useState } from 'react';

const Task2 = () => {
  const [isShowText, setIsShowText] = useState(true);

  const showText = () => {
    setIsShowText(showText => !showText);
  };

  return (
    <>
      <button onClick={showText}>
        {isShowText ? 'Скрыть текст' : 'Показать текст'}
      </button>
      {isShowText && <p>Этот текст может быть скрыт или показан</p>}
    </>
  );
};

export default Task2;
