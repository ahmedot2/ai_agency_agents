import type { Tool, Directory, Pricing } from './types';
import toolsData from './ai-tools.json';
import directoriesData from './ai-directories.json';

const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

const uniqueTools = toolsData.reduce((acc: any[], current) => {
  if (!acc.find((item) => item.name === current.name)) {
    acc.push(current);
  }
  return acc;
}, []);

const uniqueDirectories = directoriesData.reduce((acc: any[], current) => {
  if (!acc.find((item) => item.name === current.name)) {
    acc.push(current);
  }
  return acc;
}, []);


export const tools: Tool[] = uniqueTools.map((tool: any, index: number) => ({
  id: `${slugify(tool.name)}-${index}`,
  name: tool.name,
  description: tool.description || 'No description available.',
  url: tool.url || '#',
  categories: tool.category ? [tool.category] : ['General'],
  pricing: 'Free' as Pricing, // Placeholder
  source: tool.source,
  image: tool.image || `https://image.thum.io/get/width/600/crop/400/${tool.url || 'https://example.com'}`,
  imageHint: 'website screenshot'
}));

export const directories: Directory[] = uniqueDirectories
  .sort((a, b) => (b.domainRating || 0) - (a.domainRating || 0))
  .map((dir: any, index: number) => ({
  id: `${slugify(dir.name)}-${index}`,
  name: dir.name,
  url: dir.url || '#',
  description: dir.description || 'No description available.',
  domainRating: dir.domainRating,
  categories: ['General AI Tools'], // Placeholder
  source: dir.source,
  verified: false, // Placeholder,
  image: `https://image.thum.io/get/width/600/crop/400/${dir.url || 'https://example.com'}`,
  imageHint: 'website screenshot'
}));


export const allCategories = {
  tools: [...new Set(tools.flatMap(t => t.categories))],
  directories: [...new Set(directories.flatMap(d => d.categories))],
};

export const allPricing: Array<Tool['pricing']> = ['Free', 'Freemium', 'Paid', 'Contact for pricing'];