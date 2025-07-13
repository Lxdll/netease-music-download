import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Recommend from './components/Recommend.tsx';
import Playlist from './components/Playlist.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      // { index: true, element: <Home /> },
      { path: '/recommend', element: <Recommend /> },
      { path: '/playlist/:playlistId', element: <Playlist /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
);
