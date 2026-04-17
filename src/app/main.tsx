import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/app/index.css';
import RootLayout from '@/app/layout/RootLayout';

const root = createRoot(document.getElementById('root')!);

const App = import.meta.env.MODE === 'development' ? (
  <StrictMode>
    <RootLayout />
  </StrictMode>
) : (
  <RootLayout />
);

root.render(App);
