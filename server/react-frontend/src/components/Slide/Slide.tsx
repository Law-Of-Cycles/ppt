import React, { CSSProperties } from 'react';
import { SlideComponent, PPTThemeColors } from '../../templates/types';
import './Slide.css';

interface SlideProps {
  components: SlideComponent[];
  width?: number;
  height?: number;
  scale?: number;
  theme?: {
    colors: PPTThemeColors;
    fonts?: {
      heading: string;
      body: string;
      code?: string;
    };
  };
}

const Slide: React.FC<SlideProps> = ({ 
  components, 
  width = 1024, 
  height = 768, 
  scale = 1,
  theme 
}) => {
  const slideStyle: CSSProperties = {
    width: `${width}px`,
    height: `${height}px`,
    transform: `scale(${scale})`,
    transformOrigin: 'top left',
    backgroundColor: theme?.colors.background || '#ffffff',
  };

  const renderComponent = (component: SlideComponent) => {
    const componentStyle: CSSProperties = {
      position: 'absolute',
      left: `${component.position.x}%`,
      top: `${component.position.y}%`,
      width: `${component.position.width}%`,
      height: `${component.position.height}%`,
      ...component.style,
    };

    switch (component.type) {
      case 'text':
        return (
          <div
            key={component.id}
            className="slide-component slide-text"
            style={componentStyle}
          >
            <p style={{ 
              margin: 0, 
              color: component.style?.color || theme?.colors.text || '#000',
              fontSize: component.style?.fontSize || 16,
              fontFamily: component.style?.fontFamily || 'Arial',
              fontWeight: component.style?.fontWeight || 'normal',
              textAlign: component.style?.textAlign || 'left',
              lineHeight: 1.5,
            }}>
              {component.content || component.placeholder}
            </p>
          </div>
        );
      
      case 'image':
        return (
          <div
            key={component.id}
            className="slide-component slide-image"
            style={componentStyle}
          >
            <img 
              src={component.content || '/placeholder.png'} 
              alt={component.placeholder || 'Slide image'}
              style={{ 
                width: '100%', 
                height: '100%',
                objectFit: 'contain'
              }} 
            />
          </div>
        );
      
      case 'shape':
        return (
          <div
            key={component.id}
            className="slide-component slide-shape"
            style={{
              ...componentStyle,
              backgroundColor: component.style?.backgroundColor || theme?.colors?.primary || '#0052cc',
              borderRadius: component.style?.borderRadius || 0,
            }}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="slide-container">
      <div className="slide" style={slideStyle}>
        {components.map(renderComponent)}
      </div>
    </div>
  );
};

export default Slide;
