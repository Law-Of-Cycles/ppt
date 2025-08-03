// PPT模板类型定义
export interface PPTThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  titleText: string;
  subtitleText: string;
  border: string;
  shadow: string;
}

export interface PPTSlideLayout {
  type: 'title' | 'content' | 'twoColumn' | 'image' | 'chart' | 'blank';
  name: string;
  description: string;
  components: SlideComponent[];
}

export interface SlideComponent {
  id: string;
  type: 'text' | 'image' | 'shape' | 'chart' | 'table';
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  style?: {
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: string;
    color?: string;
    backgroundColor?: string;
    borderRadius?: number;
    padding?: number;
    textAlign?: 'left' | 'center' | 'right';
    verticalAlign?: 'top' | 'middle' | 'bottom';
  };
  content?: any;
  placeholder?: string;
}

export interface PPTTemplate {
  id: string;
  name: string;
  description: string;
  category: 'business' | 'academic' | 'creative' | 'minimal' | 'tech';
  thumbnail: string;
  theme: {
    colors: PPTThemeColors;
    fonts: {
      heading: string;
      body: string;
      code?: string;
    };
    animations?: {
      slideTransition?: string;
      elementAnimation?: string;
    };
  };
  layouts: PPTSlideLayout[];
  defaultSlideSize: {
    width: number;
    height: number;
  };
  metadata: {
    author: string;
    version: string;
    createdAt: string;
    tags: string[];
  };
}

export interface PPTTemplatePreview {
  templateId: string;
  slides: Array<{
    layout: PPTSlideLayout;
    content: Record<string, any>;
  }>;
  currentTheme?: PPTThemeColors;
}
