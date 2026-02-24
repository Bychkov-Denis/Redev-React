import { useContext } from 'react';
import { translations } from '../utils';
import { LanguageContext } from './LanguageProvider';
import { ThemeContext } from './ThemeProvider';

const UserProfile = () => {
  const { language } = useContext(LanguageContext);
  const { theme } = useContext(ThemeContext);

  const styles = {
    backgroundColor: theme === 'light' ? '#fff' : '#444',
    color: theme === 'light' ? '#333' : '#fff',
    border: `2px solid ${theme === 'light' ? '#ddd' : '#666'}`,
    padding: '15px',
    marginTop: '20px',
    transition: 'all 0.2s ease',
  };

  return (
    <div style={styles}>
      <h2>{translations[language].profile}</h2>
    </div>
  );
};

export default UserProfile;
