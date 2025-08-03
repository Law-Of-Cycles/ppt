import { PPTSlideLayout, SlideComponent } from '../../templates/types';

class SlideLayoutManager {
  defaultSize: { width: number; height: number };

  constructor(defaultSize: { width: number; height: number }) {
    this.defaultSize = defaultSize;
  }

  processLayout(layout: PPTSlideLayout, content: Record<string, any>): SlideComponent[] {
    return layout.components.map(component => {
      const { id, position, style } = component;
      const newContent = content[id] || component.content;
      return {
        id,
        type: component.type,
        position: this.calculatePosition(position, content[id]?.position || {}),
        style: { ...style, ...content[id]?.style },
        content: newContent
      };
    });
  }

  calculatePosition(position: SlideComponent['position'], customPosition: Partial<SlideComponent['position']>): SlideComponent['position'] {
    return {
      x: customPosition.x || position.x,
      y: customPosition.y || position.y,
      width: customPosition.width || position.width,
      height: customPosition.height || position.height
    };
  }
}

export default SlideLayoutManager;

