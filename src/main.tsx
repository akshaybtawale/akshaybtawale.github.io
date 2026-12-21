import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import '@fontsource-variable/plus-jakarta-sans/wght-italic.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import App from './App.tsx';
import './index.css';

const isProtectedImageTarget = (target: EventTarget | null) =>
  target instanceof Element && Boolean(target.closest('img, [data-image-shield]'));

document.addEventListener('contextmenu', (event) => {
  if (isProtectedImageTarget(event.target)) {
    event.preventDefault();
  }
});

document.addEventListener('dragstart', (event) => {
  if (isProtectedImageTarget(event.target)) {
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(<App />);
