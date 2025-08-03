import React, { useState } from 'react';
import { PPTThemeColors, PPTTemplate } from './types';

interface TemplatePreviewProps {
  template: PPTTemplate;
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ template }) => {
  const [theme, setTheme] = useState<PPTThemeColors>(template.theme.colors);

  const handleThemeChange = (newTheme: PPTThemeColors) => {
    setTheme(newTheme);
  };

  return (
    <div className="template-preview" style={{ backgroundColor: theme.background }}>
      <h2 style={{ color: theme.titleText }}>{template.name}</h2>
      <p>{template.description}</p>
      <div className="slide-preview">
        {template.layouts.map((layout, index) => (
          <div key={index} className="slide-layout">
            <h3 style={{ color: theme.subtitleText }}>{layout.name}</h3>
            <p>{layout.description}</p>
          </div>
        ))}
      </div>
      <button onClick={() => handleThemeChange(template.theme.colors)}>Reset Theme</button>
    </div>
  );
};

export default TemplatePreview;

