import { createRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import './styles/base.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<App />);
