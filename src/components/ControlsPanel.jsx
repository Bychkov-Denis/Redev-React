import { useContext } from 'react';
import { LanguageContext } from './LanguageProvider';
import { ThemeContext } from './ThemeProvider';

const ControlsPanel = () => {
  const { toggleLanguage } = useContext(LanguageContext);
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <div className="controls__container">
      <button onClick={toggleLanguage}>Сменить язык</button>
      <button onClick={toggleTheme}>Сменить тему</button>
    </div>
  );
};

export default ControlsPanel;
