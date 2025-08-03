import { RouterProvider } from 'react-router-dom';
import router from './router';
import './App.css';
import TemplatePreview from './templates/TemplatePreview';
import templateData from './templates/templateData';

function App() {
  return (
    <div>
      <RouterProvider router={router} />
      <h1>PPT Template Previews</h1>
      {templateData.map((template) => (
        <TemplatePreview key={template.id} template={template} />
      ))}
    </div>
  );
}

export default App;
