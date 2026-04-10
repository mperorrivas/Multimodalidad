import { createBrowserRouter } from 'react-router';
import { RootLayout } from './components/RootLayout';
import { Home } from './pages/Home';
import { Research } from './pages/Research';
import { Publications } from './pages/Publications';
import { Teaching } from './pages/Teaching';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'research', Component: Research },
      { path: 'publications', Component: Publications },
      { path: 'teaching', Component: Teaching },
      { path: 'about', Component: About },
      { path: '*', Component: NotFound },
    ],
  },
]);
