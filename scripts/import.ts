import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const REPO_AI_COLLECTION = 'https://github.com/ai-collection/ai-collection.git';
const REPO_TOP_AI_DIRECTORIES = 'https://github.com/ozgrozer/top-ai-directories.git';
const TMP_DIR = 'tmp';
const OUTPUT_DIR = 'src/lib';
const AI_COLLECTION_DIR = path.join(TMP_DIR, 'ai-collection');
const TOP_AI_DIRECTORIES_DIR = path.join(TMP_DIR, 'top-ai-directories');

const cloneRepo = (repoUrl: string, localPath: string) => {
  if (fs.existsSync(localPath)) {
    console.log(`Directory ${localPath} already exists. Pulling latest changes.`);
    try {
      execSync(`git -C ${localPath} pull`);
    } catch (error) {
      console.error(`Failed to pull latest changes for ${localPath}:`, error);
    }
    return;
  }
  console.log(`Cloning ${repoUrl} into ${localPath}...`);
  execSync(`git clone ${repoUrl} ${localPath}`);
  console.log('Clone complete.');
};

const parseAiCollection = () => {
  console.log('Parsing ai-collection...');
  const readmeContent = fs.readFileSync(path.join(AI_COLLECTION_DIR, 'README.md'), 'utf-8');
  const lines = readmeContent.split('\n');
  
  const tools = [];
  let currentCategory = 'General';
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('## ')) {
      currentCategory = line.substring(3).trim();
    }

    if (line.startsWith('### ')) {
      const tool = { name: line.substring(4).trim(), category: currentCategory, source: 'ai-collection' };
      
      // Look for image, description, url in the next lines
      let j = i + 1;
      while (j < lines.length && !lines[j].startsWith('### ') && !lines[j].startsWith('## ')) {
        const nextLine = lines[j];
        if (nextLine.includes('<img')) {
          const srcMatch = nextLine.match(/src="(.*?)"/);
          if (srcMatch) tool.image = srcMatch[1];
        }
        if (nextLine.startsWith('#### ')) {
          tool.description = nextLine.substring(5).trim();
        }
        if (nextLine.includes('[Visit]')) {
          const urlMatch = nextLine.match(/\((.*?)\)/);
          if (urlMatch) tool.url = urlMatch[1];
        }
        if (nextLine.includes('[More Information and Pricing]')) {
            const pricingUrlMatch = nextLine.match(/\((.*?)\)/);
            if (pricingUrlMatch) tool.pricingUrl = pricingUrlMatch[1];
        }
        j++;
      }
      tools.push(tool);
    }
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'ai-tools.json'), JSON.stringify(tools, null, 2));
  console.log(`Successfully parsed and saved ${tools.length} tools from ai-collection.`);
};

const parseTopAiDirectories = () => {
  console.log('Parsing top-ai-directories...');
  const readmeContent = fs.readFileSync(path.join(TOP_AI_DIRECTORIES_DIR, 'readme.md'), 'utf-8');
  
  const directories = [];
  const directoryRegex = /\| \[(.*?)\]\((.*?)\) \| (.*?) \| (.*?) \|/g;
  let match;

  while ((match = directoryRegex.exec(readmeContent)) !== null) {
    const domainRating = parseInt(match[3].trim(), 10);
    if(isNaN(domainRating)) continue;

    directories.push({
      name: match[1].trim(),
      url: match[2].trim(),
      domainRating: domainRating,
      description: match[4].trim(),
      source: 'top-ai-directories'
    });
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'ai-directories.json'), JSON.stringify(directories, null, 2));
  console.log(`Successfully parsed and saved ${directories.length} directories from top-ai-directories.`);
};

const main = () => {
  if (!fs.existsSync(TMP_DIR)) {
    fs.mkdirSync(TMP_DIR);
  }
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
  }

  cloneRepo(REPO_AI_COLLECTION, AI_COLLECTION_DIR);
  cloneRepo(REPO_TOP_AI_DIRECTORIES, TOP_AI_DIRECTORIES_DIR);

  parseAiCollection();
  parseTopAiDirectories();

  console.log('Data import script finished.');
};

main();