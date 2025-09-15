import type { Tool, Directory, Pricing } from './types';
import toolsData from './ai-tools.json';
import directoriesData from './ai-directories.json';
import directoryImages from './directory-images.json';
import { PlaceHolderImages } from './placeholder-images';

const slugify = (text: string) => {
  if (typeof text !== 'string') {
    return '';
  }
  const slug = text
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars except -
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
  return slug || text.replace(/[^a-z0-9]/gi, '').toLowerCase(); // Fallback for empty slugs
}

const uniqueTools = toolsData.reduce((acc: any[], current) => {
  if (current.name && !acc.find((item) => item.name === current.name)) {
    acc.push(current);
  }
  return acc;
}, []);

const uniqueDirectories = directoriesData.reduce((acc: any[], current) => {
    if (current.name && !acc.find((item) => item.name === current.name)) {
      acc.push(current);
    }
    return acc;
  }, []);

const cacheBuster = `?v=${new Date().getTime()}`;

const getImageFor = (name: string, index: number, isDirectory = false) => {
  let imageUrl;
  let imageHint = 'website screenshot';

  if (isDirectory) {
      const manualImage = directoryImages.find(d => d.name === name);
      if (manualImage && manualImage.imageUrl) {
          imageUrl = manualImage.imageUrl;
          imageHint = 'curated image';
      }
  }
  
  if (!imageUrl) {
    const slug = slugify(name);
    const match = PlaceHolderImages.find(p => p.id === slug);
    if (match) {
        imageUrl = match.imageUrl;
        imageHint = match.imageHint;
    }
  }

  // Fallback to a deterministic placeholder if no specific image is found
  if (!imageUrl) {
    const fallbackIndex = index % PlaceHolderImages.length;
    const fallbackImage = PlaceHolderImages[fallbackIndex];
    imageUrl = fallbackImage.imageUrl;
    imageHint = fallbackImage.imageHint;
  }

  return {
      url: imageUrl,
      hint: imageHint
  };
}

export const tools: Tool[] = uniqueTools.map((tool: any, index: number) => {
    const imageInfo = getImageFor(tool.name, index);
    const imageUrl = tool.image ? `${tool.image}` : imageInfo.url;
    const imageHint = tool.image ? slugify(tool.name) : imageInfo.hint;

    return {
        id: `${slugify(tool.name)}-${index}`,
        name: tool.name,
        description: tool.description || 'No description available.',
        url: tool.url || '#',
        categories: tool.category ? [tool.category] : ['General'],
        pricing: 'Free' as Pricing, // Placeholder
        source: tool.source,
        image: `${imageUrl}${imageUrl.includes('picsum.photos') ? '' : cacheBuster}`,
        imageHint: imageHint,
    }
}).filter(tool => tool.name);

export const directories: Directory[] = uniqueDirectories
  .sort((a, b) => (b.domainRating || 0) - (a.domainRating || 0))
  .map((dir: any, index: number) => {
    const image = getImageFor(dir.name, index, true);
    return {
        id: `${slugify(dir.name)}-${index}`,
        name: dir.name,
        url: dir.url || '#',
        description: dir.description || 'No description available.',
        domainRating: dir.domainRating,
        categories: ['General AI Tools'], // Placeholder
        source: dir.source,
        verified: false, // Placeholder,
        image: `${image.url}${image.url.includes('picsum.photos') ? '' : cacheBuster}`,
        imageHint: image.hint
    }
}).filter(dir => dir.name);


export const allCategories = {
  tools: [...new Set(tools.flatMap(t => t.categories))].sort(),
  directories: [...new Set(directories.flatMap(d => d.categories))].sort(),
};

export const allPricing: Array<Tool['pricing']> = ['Free', 'Freemium', 'Paid', 'Contact for pricing'];
