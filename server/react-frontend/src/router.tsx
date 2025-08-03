import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Upload from './pages/Upload/Upload';
import NotFound from './pages/NotFound/NotFound';
import PPTDemo from './pages/PPTDemo/PPTDemo';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'upload',
        element: <Upload />,
      },
      {
        path: 'ppt-demo',
        element: <PPTDemo />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
