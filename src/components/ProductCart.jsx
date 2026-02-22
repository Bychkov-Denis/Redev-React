import { useCallback, useState } from 'react';
import CartItem from './CartItem';

const ProductCart = () => {
  const [cart, setCart] = useState([
    { id: 1, title: 'Футболка', count: 1 },
    { id: 2, title: 'Кепка', count: 2 },
  ]);

  const cleanCart = () => {
    setCart([]);
  };

  const changeCount = useCallback(itemId => {
    setCart(cart =>
      cart.map(item =>
        item.id === itemId ? { ...item, count: item.count + 1 } : item,
      ),
    );
  }, []);

  const deleteCartItem = useCallback(itemId => {
    setCart(cart => cart.filter(item => item.id !== itemId));
  }, []);

  return (
    <div className="container">
      <h2>Корзина товаров</h2>
      <ul>
        {cart.map(({ id, title, count }) => (
          <CartItem
            key={id}
            id={id}
            title={title}
            count={count}
            onIncrement={changeCount}
            onDelete={deleteCartItem}
          />
        ))}
      </ul>
      <button className="cart__btn" onClick={cleanCart}>
        Очистить корзину
      </button>
    </div>
  );
};

export default ProductCart;
