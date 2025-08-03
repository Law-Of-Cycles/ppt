import React, { useState } from 'react';
import PPTRenderer from '../../components/PPTRenderer';
import { getTemplateById } from '../../templates/templateData';
import './PPTDemo.css';

const PPTDemo: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const template = getTemplateById('template_business');

  // Sample content for demonstration
  const sampleContent = {
    title: {
      'title-main': {
        content: 'Welcome to PPT Renderer Demo'
      }
    },
    sections: [
      {
        layoutType: 'content',
        'content-body': {
          content: 'This is the first slide with content. The PPT renderer supports dynamic content and automatic layout.'
        }
      },
      {
        layoutType: 'content',
        'content-body': {
          content: 'Second slide demonstrates responsive design. Try resizing your browser window to see how the slides adapt.'
        }
      },
      {
        layoutType: 'content',
        'content-body': {
          content: 'Third slide shows navigation features. Use arrow keys or click buttons to navigate between slides.'
        }
      }
    ]
  };

  if (!template) {
    return <div>Template not found</div>;
  }

  return (
    <div className="ppt-demo-page">
      <h1>PPT Renderer Demo</h1>
      <div className="ppt-demo-container">
        <PPTRenderer
          template={template}
          content={sampleContent}
          currentSlideIndex={currentSlideIndex}
          onSlideChange={setCurrentSlideIndex}
        />
      </div>
    </div>
  );
};

export default PPTDemo;
