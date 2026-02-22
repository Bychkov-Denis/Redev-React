import { memo } from 'react';

const CartItem = ({ id, title, count, onIncrement, onDelete }) => {
  console.log(`CartItem with id:${id} and title: ${title} rerender`);

  return (
    <li className="cart__item">
      <p className="cart__name">
        {title} (Кол-во: {count})
      </p>
      <div className="cart__btns">
        <button onClick={() => onIncrement(id)}>+1</button>
        <button onClick={() => onDelete(id)}>Удалить</button>
      </div>
    </li>
  );
};

export default memo(CartItem);
