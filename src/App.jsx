import './App.css';
import ProductCart from './components/ProductCart';
import Profile from './components/Profile';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="wrapper">
      <Profile />
      <TodoList />
      <ProductCart />
    </div>
  );
}

export default App;
