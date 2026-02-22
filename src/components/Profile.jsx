import { useState } from 'react';
import UserInfo from './UserInfo';

const Profile = () => {
  const [user, setUser] = useState({
    name: 'Иван',
    age: 25,
    isActive: true,
  });

  const [count, setCount] = useState(1);

  let { age, isActive } = user;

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

  const increment = () => {
    setCount(prev => prev + 1);
  };

  return (
    <div className="container">
      <h2>Профиль пользователя</h2>
      <div className="profile__btns">
        <UserInfo user={user} />
        <button onClick={changeName}>Сменить имя</button>
        <button onClick={increaseAge}>Увеличить возраст</button>
        <button onClick={changeisActive}>Переключить активность</button>
      </div>
      <p>Значнеие счётчика: {count}</p>
      <button onClick={increment}>Увеличить значение счётчика на 1</button>
    </div>
  );
};

export default Profile;
