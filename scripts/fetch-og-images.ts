import fs from 'fs/promises';
import path from 'path';
import { JSDOM } from 'jsdom';
import directories from '../src/lib/ai-directories.json';

const directoryImagesPath = path.join(__dirname, '../src/lib/directory-images.json');
const imagesDir = path.join(__dirname, '../public/directory-images');

const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

async function fetchOgImage(url: string): Promise<string | null> {
  try {
    const response = await fetch(url);
    const html = await response.text();
    const dom = new JSDOM(html);
    const ogImageElement = dom.window.document.querySelector('meta[property="og:image"]');
    if (ogImageElement) {
      return ogImageElement.getAttribute('content');
    }
    return null;
  } catch (error) {
    console.error(`Error fetching og:image for ${url}:`, error);
    return null;
  }
}

async function downloadImage(url: string, name: string): Promise<string | null> {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            return null;
        }
        const buffer = await response.arrayBuffer();
        const fileExtension = path.extname(new URL(url).pathname) || '.png';
        const fileName = `${slugify(name)}${fileExtension}`;
        const filePath = path.join(imagesDir, fileName);
        await fs.writeFile(filePath, Buffer.from(buffer));
        return `/directory-images/${fileName}`;
    } catch (error) {
        console.error(`Error downloading image for ${name}:`, error);
        return null;
    }
}

async function updateDirectoryImages() {
  await fs.mkdir(imagesDir, { recursive: true });
  let existingImages: { name: string; imageUrl: string }[] = [];
  try {
    const data = await fs.readFile(directoryImagesPath, 'utf-8');
    existingImages = JSON.parse(data);
  } catch (error) {
    // File might not exist, which is fine
  }

  for (const directory of directories) {
    const existingImage = existingImages.find((img) => img.name === directory.name);
    if (!existingImage) {
      let imageUrl = await fetchOgImage(directory.url);
      if (!imageUrl) {
        try {
          const domain = new URL(directory.url).hostname;
          imageUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
        } catch (error) {
            console.error(`Error generating favicon URL for ${directory.url}:`, error);
        }
      }

      if (imageUrl) {
        const localImagePath = await downloadImage(imageUrl, directory.name);
        if (localImagePath) {
            existingImages.push({ name: directory.name, imageUrl: localImagePath });
            console.log(`Downloaded image for ${directory.name}: ${localImagePath}`);
        }
      }
    }
  }

  await fs.writeFile(directoryImagesPath, JSON.stringify(existingImages, null, 2));
  console.log('Successfully updated directory images.');
}

updateDirectoryImages();
