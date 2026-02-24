import { useContext } from 'react';
import { translations } from '../utils';
import { LanguageContext } from './LanguageProvider';
import { ThemeContext } from './ThemeProvider';

const Header = () => {
  const { language } = useContext(LanguageContext);
  const { theme } = useContext(ThemeContext);

  const styles = {
    backgroundColor: theme === 'light' ? '#f0f0f0' : '#333',
    color: theme === 'light' ? '#333' : '#f0f0f0',
    padding: '20px',
    transition: 'all 0.2s ease',
  };

  return (
    <header className="header" style={styles}>
      <h1>{translations[language].welcome}</h1>
      <p>Текущий язык: {language}</p>
      <p>Текущая тема: {theme}</p>
    </header>
  );
};

export default Header;
