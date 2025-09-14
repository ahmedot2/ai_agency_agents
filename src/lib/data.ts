import type { Tool, Directory, Pricing } from './types';
import toolsData from './ai-tools.json';
import directoriesData from './ai-directories.json';
import { PlaceHolderImages } from './placeholder-images';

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

const getImageFor = (name: string, isDirectory = false) => {
    const slug = slugify(name);
    const match = PlaceHolderImages.find(p => p.id === slug);
    if (match) {
        return {
            url: match.imageUrl,
            hint: match.imageHint
        }
    }
    if(isDirectory) {
        return {
            url: `https://image.thum.io/get/width/600/crop/400/noanimate/https://${slug}.com`,
            hint: 'website screenshot'
        }
    }
    return {
        url: `https://picsum.photos/seed/${slug}/600/400`,
        hint: 'abstract'
    }
}

export const tools: Tool[] = uniqueTools.map((tool: any, index: number) => {
    const image = getImageFor(tool.name);
    return {
        id: `${slugify(tool.name)}-${index}`,
        name: tool.name,
        description: tool.description || 'No description available.',
        url: tool.url || '#',
        categories: tool.category ? [tool.category] : ['General'],
        pricing: 'Free' as Pricing, // Placeholder
        source: tool.source,
        image: tool.image || image.url,
        imageHint: image.hint
    }
});

export const directories: Directory[] = uniqueDirectories
  .sort((a, b) => (b.domainRating || 0) - (a.domainRating || 0))
  .map((dir: any, index: number) => {
    const image = getImageFor(dir.name, true);
    return {
        id: `${slugify(dir.name)}-${index}`,
        name: dir.name,
        url: dir.url || '#',
        description: dir.description || 'No description available.',
        domainRating: dir.domainRating,
        categories: ['General AI Tools'], // Placeholder
        source: dir.source,
        verified: false, // Placeholder,
        image: dir.image || image.url,
        imageHint: image.hint
    }
});


export const allCategories = {
  tools: [...new Set(tools.flatMap(t => t.categories))],
  directories: [...new Set(directories.flatMap(d => d.categories))],
};

export const allPricing: Array<Tool['pricing']> = ['Free', 'Freemium', 'Paid', 'Contact for pricing'];
