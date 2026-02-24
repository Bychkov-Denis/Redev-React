import './App.css';
import ControlsPanel from './components/ControlsPanel';
import Header from './components/Header';
import LanguageProvider from './components/LanguageProvider';
import ThemeProvider from './components/ThemeProvider';
import UserProfile from './components/UserProfile';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <ControlsPanel />
        <Header />
        <UserProfile />
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
