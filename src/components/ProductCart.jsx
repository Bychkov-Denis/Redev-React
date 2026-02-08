import { useState } from 'react';

const ProductCart = () => {
  const [cart, setCart] = useState([
    { id: 1, title: 'Футболка', count: 1 },
    { id: 2, title: 'Кепка', count: 2 },
  ]);

  const cleanCart = () => {
    setCart([]);
  };

  const changeCount = itemId => {
    setCart(cart =>
      cart.map(item =>
        item.id === itemId ? { ...item, count: item.count + 1 } : item,
      ),
    );
  };

  const deleteCartItem = itemId => {
    setCart(cart => cart.filter(item => item.id !== itemId));
  };

  return (
    <div className="container">
      <h2>Корзина товаров</h2>
      <ul>
        {cart.map(({ id, title, count }) => (
          <li key={id} className="cart__item">
            <p className="cart__name">
              {title} (Кол-во: {count})
            </p>
            <div className="cart__btns">
              <button onClick={() => changeCount(id)}>+1</button>
              <button onClick={() => deleteCartItem(id)}>Удалить</button>
            </div>
          </li>
        ))}
      </ul>
      <button className="cart__btn" onClick={cleanCart}>
        Очистить корзину
      </button>
    </div>
  );
};

export default ProductCart;
