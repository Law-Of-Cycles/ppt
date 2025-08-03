import React, { useState, useEffect, useRef } from 'react';
import { PPTTemplate } from '../../templates/types';
import Slide from '../Slide';
import SlideLayoutManager from './SlideLayoutManager';
import './PPTRenderer.css';

interface PPTRendererProps {
  template: PPTTemplate;
  content?: Record<string, any>;
  currentSlideIndex?: number;
  onSlideChange?: (index: number) => void;
}

const PPTRenderer: React.FC<PPTRendererProps> = ({ 
  template, 
  content = {},
  currentSlideIndex = 0,
  onSlideChange
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [, setContainerSize] = useState({ width: 0, height: 0 });
  
  const layoutManager = new SlideLayoutManager(template.defaultSlideSize);

  // Calculate responsive scale
  useEffect(() => {
    const calculateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const containerHeight = containerRef.current.clientHeight;
        const slideWidth = template.defaultSlideSize.width;
        const slideHeight = template.defaultSlideSize.height;
        
        const scaleX = containerWidth / slideWidth;
        const scaleY = containerHeight / slideHeight;
        const newScale = Math.min(scaleX, scaleY) * 0.9; // 90% to add some padding
        
        setScale(newScale);
        setContainerSize({ width: containerWidth, height: containerHeight });
      }
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    
    return () => window.removeEventListener('resize', calculateScale);
  }, [template.defaultSlideSize]);

  // Generate slides with appropriate layouts
  const generateSlides = () => {
    const slides = [];
    
    // Title slide
    if (template.layouts.find(l => l.type === 'title')) {
      const titleLayout = template.layouts.find(l => l.type === 'title')!;
      const titleComponents = layoutManager.processLayout(titleLayout, content.title || {});
      slides.push({
        layout: titleLayout,
        components: titleComponents
      });
    }
    
    // Content slides
    if (content.sections && Array.isArray(content.sections)) {
      content.sections.forEach((section: any) => {
        const layoutType = section.layoutType || 'content';
        const layout = template.layouts.find(l => l.type === layoutType) || 
                      template.layouts.find(l => l.type === 'content')!;
        
        if (layout) {
          const components = layoutManager.processLayout(layout, section);
          slides.push({
            layout,
            components
          });
        }
      });
    }
    
    return slides;
  };

  const slides = generateSlides();

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      onSlideChange?.(currentSlideIndex - 1);
    }
  };

  const handleNextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      onSlideChange?.(currentSlideIndex + 1);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrevSlide();
    if (e.key === 'ArrowRight') handleNextSlide();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  return (
    <div className="ppt-renderer" ref={containerRef}>
      <div className="ppt-viewport">
        {slides[currentSlideIndex] && (
          <Slide
            components={slides[currentSlideIndex].components}
            width={template.defaultSlideSize.width}
            height={template.defaultSlideSize.height}
            scale={scale}
            theme={template.theme}
          />
        )}
      </div>
      
      <div className="ppt-controls">
        <button 
          className="ppt-control-btn ppt-prev"
          onClick={handlePrevSlide}
          disabled={currentSlideIndex === 0}
        >
          ← Previous
        </button>
        
        <div className="ppt-slide-indicator">
          {currentSlideIndex + 1} / {slides.length}
        </div>
        
        <button 
          className="ppt-control-btn ppt-next"
          onClick={handleNextSlide}
          disabled={currentSlideIndex === slides.length - 1}
        >
          Next →
        </button>
      </div>
      
      <div className="ppt-thumbnails">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`ppt-thumbnail ${index === currentSlideIndex ? 'active' : ''}`}
            onClick={() => onSlideChange?.(index)}
          >
            <div className="ppt-thumbnail-content">
              Slide {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PPTRenderer;
