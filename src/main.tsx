import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './style.css';

createRoot(
    // собственно, точка входа.
    // в index.html находится root, в него
    // пишется результат App. 
    // Там 6 карточек заготовленных
    document.getElementById('root')!
).render(<StrictMode><App /></StrictMode>);
