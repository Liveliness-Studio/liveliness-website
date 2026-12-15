import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/space-grotesk/index.css';
import '@fontsource-variable/archivo/index.css';
import '@fontsource-variable/jetbrains-mono/index.css';
import './styles/base.css';
import './styles/agent-window.css';
import './styles/product.css';
import Sprightwork from './pages/Sprightwork.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Sprightwork />
  </StrictMode>,
);
