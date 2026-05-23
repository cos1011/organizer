import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainPage } from './front/pages/mainpage/MainPage';
import {ProjectsPage} from "./front/pages/projects/ProjectsPage";
import {ProjectPage} from "./front/pages/projects/ProjectPage";
import { TestPage } from './front/test/pages/TestPage/TestPage';


const router = createBrowserRouter([
  {
    path: '/',
    element: <MainPage />,
    errorElement: <div>Page not found</div>
  },
  {
    path: '/projects',
    element: <ProjectsPage />,
    errorElement: <div>Page not found</div>,
  },
  {
      path: '/projects/:id',
      element: <ProjectPage />,
      errorElement: <div>Page not found</div>
  },
  {
    path: '/testing',
    element: <TestPage />
  }
]);

function App() {  
  return (
    <div className="App">
        <RouterProvider router={router} />
    </div>
  );
}

export default App;
