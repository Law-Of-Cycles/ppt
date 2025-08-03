import { PPTTemplate } from './types';
import businessTemplate from './business.json';
import academicTemplate from './academic.json';
import creativeTemplate from './creative.json';

// Type assertion to ensure JSON imports match PPTTemplate interface
const templates: PPTTemplate[] = [
  businessTemplate as PPTTemplate,
  academicTemplate as PPTTemplate,
  creativeTemplate as PPTTemplate
];

export default templates;

// Helper function to get template by ID
export const getTemplateById = (id: string): PPTTemplate | undefined => {
  return templates.find(template => template.id === id);
};

// Helper function to get templates by category
export const getTemplatesByCategory = (category: string): PPTTemplate[] => {
  return templates.filter(template => template.category === category);
};

// Helper function to get all template categories
export const getTemplateCategories = (): string[] => {
  const categories = new Set(templates.map(template => template.category));
  return Array.from(categories);
};
