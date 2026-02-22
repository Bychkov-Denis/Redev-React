import './App.css';
import ProductCart from './components/ProductCart';
import Profile from './components/Profile';
import TodoList from './components/TodoList';
import Toggle from './components/Toggle';
import { ThemeContext, themes } from './contexts/ThemeContext';

function App() {
  return (
    <div className="wrapper">
      <div className="switch__container">
        <ThemeContext.Consumer>
          {({ theme, setTheme }) => (
            <Toggle
              onChange={() => {
                if (theme === themes.light) setTheme(themes.dark);
                if (theme === themes.dark) setTheme(themes.light);
              }}
              value={theme === themes.dark}
            />
          )}
        </ThemeContext.Consumer>
      </div>
      <Profile />
      <TodoList />
      <ProductCart />
    </div>
  );
}

export default App;
