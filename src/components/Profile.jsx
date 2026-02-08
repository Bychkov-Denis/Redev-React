import { useState } from 'react';

const Profile = () => {
  const [user, setUser] = useState({
    name: 'Иван',
    age: 25,
    isActive: true,
  });

  let { name, age, isActive } = user;

  const changeName = () => {
    const newName = prompt('Введите новое имя пользователя');
    setUser(user => ({ ...user, name: newName }));
  };

  const increaseAge = () => {
    const newAge = ++age;
    setUser(user => ({ ...user, age: newAge }));
  };

  const changeisActive = () => {
    setUser(user => ({ ...user, isActive: !isActive }));
  };

  return (
    <div className="container">
      <h2>Профиль пользователя</h2>
      <p>Имя: {name}</p>
      <p>Возраст: {age}</p>
      <p>Активен: {isActive ? 'да' : 'нет'}</p>
      <div className="profile__btns">
        <button onClick={changeName}>Сменить имя</button>
        <button onClick={increaseAge}>Увеличить возраст</button>
        <button onClick={changeisActive}>Переключить активность</button>
      </div>
    </div>
  );
};

export default Profile;
