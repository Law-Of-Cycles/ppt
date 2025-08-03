import React, { useState, useEffect, useRef } from 'react';
import { PPTTemplate } from '../../templates/types';
import Slide from '../Slide';
import SlideLayoutManager from './SlideLayoutManager';
import { exportToHTML } from '../../utils/exportUtils';
import './PPTRenderer.css';

type AnimationType = 'fade' | 'slide-horizontal' | 'slide-vertical' | 'scale' | 'none';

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
  const [animationType, setAnimationType] = useState<AnimationType>('slide-horizontal');
  const [previousSlideIndex, setPreviousSlideIndex] = useState(currentSlideIndex);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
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

  // Track slide changes for animation
  useEffect(() => {
    if (currentSlideIndex !== previousSlideIndex) {
      setIsAnimating(true);
      setPreviousSlideIndex(currentSlideIndex);
      setTimeout(() => setIsAnimating(false), 500); // Animation duration
    }
  }, [currentSlideIndex, previousSlideIndex]);

// Undo/Redo feature state management
const history = useRef<PPTRendererProps[]>([]);
const future = useRef<PPTRendererProps[]>([]);

const saveState = () => {
  history.current.push({
    template,
    content,
    currentSlideIndex,
  });
  if (history.current.length > 100) history.current.shift(); // Limit history to 100 states
  future.current = [];
};

const undo = () => {
  if (history.current.length > 0) {
    const previousState = history.current.pop();
    if (previousState) {
      future.current.push({
        template,
        content,
        currentSlideIndex,
      });
      setCurrentSlideIndex(previousState.currentSlideIndex || 0);
    }
  }
};

const redo = () => {
  if (future.current.length > 0) {
    const nextState = future.current.pop();
    if (nextState) {
      history.current.push({
        template,
        content,
        currentSlideIndex,
      });
      setCurrentSlideIndex(nextState.currentSlideIndex || 0);
    }
  }
};

// Save initial state to history
useEffect(() => {
  saveState();
}, []);

// Save state before making a slide change
useEffect(() => {
  saveState();
}, [currentSlideIndex]);

const handleUndo = () => undo();

const handleRedo = () => redo();

const handlePrevSlide = () => {
    if (currentSlideIndex > 0 && !isAnimating) {
      onSlideChange?.(currentSlideIndex - 1);
    }
  };

  const handleNextSlide = () => {
    if (currentSlideIndex < slides.length - 1 && !isAnimating) {
      onSlideChange?.(currentSlideIndex + 1);
    }
  };

  const handleGoToSlide = (index: number) => {
    if (index >= 0 && index < slides.length && !isAnimating) {
      onSlideChange?.(index);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error('Error attempting to enable fullscreen:', err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(err => {
        console.error('Error attempting to exit fullscreen:', err);
      });
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrevSlide();
    if (e.key === 'ArrowRight') handleNextSlide();
    if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullscreen();
    }
    if (e.key === 'Escape' && isFullscreen) {
      setIsFullscreen(false);
    }
    // Number keys for direct slide navigation
    const num = parseInt(e.key);
    if (!isNaN(num) && num > 0 && num <= slides.length) {
      handleGoToSlide(num - 1);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [currentSlideIndex, isFullscreen, slides.length]);

  const getAnimationClass = () => {
    if (!isAnimating) return '';
    const direction = currentSlideIndex > previousSlideIndex ? 'next' : 'prev';
    return `ppt-animate-${animationType}-${direction}`;
  };

  return (
    <div className={`ppt-renderer ${isFullscreen ? 'fullscreen' : ''}`} ref={containerRef}>
      {/* Progress Bar */}
      <div className="ppt-progress-bar">
        <div 
          className="ppt-progress-fill" 
          style={{ width: `${((currentSlideIndex + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Animation Type Selector */}
      {!isFullscreen && (
        <div className="ppt-animation-selector">
          <label>Animation: </label>
          <select 
            value={animationType} 
            onChange={(e) => setAnimationType(e.target.value as AnimationType)}
            className="ppt-animation-select"
          >
            <option value="none">None</option>
            <option value="fade">Fade</option>
            <option value="slide-horizontal">Slide Horizontal</option>
            <option value="slide-vertical">Slide Vertical</option>
            <option value="scale">Scale</option>
          </select>
        </div>
      )}

      <div className="ppt-viewport">
        <div className={`ppt-slide-wrapper ${getAnimationClass()}`}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`ppt-slide-container ${
                index === currentSlideIndex ? 'current' : 
                index === previousSlideIndex ? 'previous' : ''
              }`}
              style={{
                display: index === currentSlideIndex || 
                        (index === previousSlideIndex && isAnimating) ? 'block' : 'none'
              }}
            >
              <Slide
                components={slide.components}
                width={template.defaultSlideSize.width}
                height={template.defaultSlideSize.height}
                scale={scale}
                theme={template.theme}
              />
            </div>
          ))}
        </div>
      </div>
      
      <div className="ppt-controls">
        <button 
          className="ppt-control-btn ppt-prev"
          onClick={handlePrevSlide}
          disabled={currentSlideIndex === 0 || isAnimating}
        >
          ← Previous
        </button>
        
        <div className="ppt-slide-indicator">
          {currentSlideIndex + 1} / {slides.length}
        </div>
        
        <button 
          className="ppt-control-btn ppt-next"
          onClick={handleNextSlide}
          disabled={currentSlideIndex === slides.length - 1 || isAnimating}
        >
          Next →
        </button>
        
          <button
            className="ppt-control-btn ppt-fullscreen"
            onClick={toggleFullscreen}
            title="Press F for fullscreen"
          >
            {isFullscreen ? '⊡' : '⛶'}
          </button>
          <button
            className="ppt-control-btn ppt-export"
            onClick={exportToHTML}
            title="Export to HTML"
          >
            Export
          </button>
      </div>
      
      {/* Slide Navigation Dots */}
      <div className="ppt-dots-navigation">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`ppt-dot ${index === currentSlideIndex ? 'active' : ''}`}
            onClick={() => handleGoToSlide(index)}
            disabled={isAnimating}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Keyboard Shortcuts Info */}
      {!isFullscreen && (
        <div className="ppt-shortcuts-info">
          <span>← →: Navigate</span>
          <span>1-9: Jump to slide</span>
          <span>F: Fullscreen</span>
        </div>
      )}
    </div>
  );
};

export default PPTRenderer;
