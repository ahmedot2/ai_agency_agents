import type { Tool, Directory } from './types';

export const tools: Tool[] = [
  {
    id: 'voispark',
    name: 'VoiSpark',
    description: 'All in One AI Voice Generator Platform | Text-to-Speech & Voice Cloning.',
    url: 'https://voispark.com/',
    categories: ['Text-to-Speech', 'Voice Cloning'],
    pricing: 'Freemium',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/1/600/400',
    imageHint: 'abstract audio'
  },
  {
    id: 'jobwinner',
    name: 'JobWinner',
    description: 'AI-powered resume builder to help you land your dream job.',
    url: '#',
    categories: ['Productivity', 'Job Application'],
    pricing: 'Paid',
    source: 'thataicollection',
    image: 'https://picsum.photos/seed/2/600/400',
    imageHint: 'professional document'
  },
  {
    id: 'automusic',
    name: 'Automusic',
    description: 'Create unique, royalty-free music in seconds with the power of AI.',
    url: '#',
    categories: ['Music Generation'],
    pricing: 'Freemium',
    source: 'thataicollection',
    image: 'https://picsum.photos/seed/3/600/400',
    imageHint: 'music notes'
  },
  {
    id: 'contentgenie',
    name: 'ContentGenie',
    description: 'Generate high-quality blog posts, articles, and social media content.',
    url: '#',
    categories: ['AI Content Generation', 'Marketing'],
    pricing: 'Paid',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/4/600/400',
    imageHint: 'writing keyboard'
  },
  {
    id: 'vidstream',
    name: 'VidStream',
    description: 'Transform your text into professional videos with AI avatars and voices.',
    url: '#',
    categories: ['Video Creation'],
    pricing: 'Freemium',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/5/600/400',
    imageHint: 'video film'
  },
  {
    id: 'designify',
    name: 'Designify',
    description: 'Create stunning graphics and designs for your brand automatically.',
    url: '#',
    categories: ['Image Generation', 'Design'],
    pricing: 'Free',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/6/600/400',
    imageHint: 'digital art'
  },
  {
    id: 'codehelper',
    name: 'CodeHelper',
    description: 'Your AI pair programmer for writing cleaner code, faster.',
    url: '#',
    categories: ['Developer Tools'],
    pricing: 'Free',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/7/600/400',
    imageHint: 'code screen'
  },
  {
    id: 'marketpeak',
    name: 'MarketPeak',
    description: 'Optimize your marketing campaigns with AI-driven insights and automation.',
    url: '#',
    categories: ['Marketing'],
    pricing: 'Paid',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/8/600/400',
    imageHint: 'chart graph'
  },
  {
    id: 'artflow',
    name: 'ArtFlow',
    description: 'Generate stunning AI art from text prompts.',
    url: '#',
    categories: ['Image Generation', 'Art'],
    pricing: 'Freemium',
    source: 'thataicollection',
    image: 'https://picsum.photos/seed/9/600/400',
    imageHint: 'paint palette'
  },
  {
    id: 'summarizeit',
    name: 'SummarizeIt',
    description: 'Summarize long articles, videos, and documents in seconds.',
    url: '#',
    categories: ['Productivity', 'Text Summarization'],
    pricing: 'Free',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/10/600/400',
    imageHint: 'book summary'
  },
  {
    id: 'slidecraft',
    name: 'SlideCraft',
    description: 'AI-powered presentation builder that designs slides for you.',
    url: '#',
    categories: ['Productivity', 'Presentations'],
    pricing: 'Paid',
    source: 'thataicollection',
    image: 'https://picsum.photos/seed/11/600/400',
    imageHint: 'presentation slides'
  },
  {
    id: 'chattutor',
    name: 'ChatTutor',
    description: 'Your personal AI tutor for any subject.',
    url: '#',
    categories: ['Education', 'Chatbot'],
    pricing: 'Freemium',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/12/600/400',
    imageHint: 'learning graduation'
  },
  {
    id: 'dataviz',
    name: 'DataViz',
    description: 'Create interactive charts and graphs from your data.',
    url: '#',
    categories: ['Data Analysis', 'Developer Tools'],
    pricing: 'Paid',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/13/600/400',
    imageHint: 'data chart'
  },
  {
    id: 'logomaker',
    name: 'LogoMaker',
    description: 'Generate professional logos for your business instantly.',
    url: '#',
    categories: ['Design', 'Branding'],
    pricing: 'Freemium',
    source: 'thataicollection',
    image: 'https://picsum.photos/seed/14/600/400',
    imageHint: 'logo design'
  },
  {
    id: 'podmagic',
    name: 'PodMagic',
    description: 'AI-powered podcast editing and enhancement.',
    url: '#',
    categories: ['Audio Editing', 'Podcast'],
    pricing: 'Paid',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/15/600/400',
    imageHint: 'microphone audio'
  },
  {
    id: 'healthai',
    name: 'HealthAI',
    description: 'AI-driven health and wellness insights.',
    url: '#',
    categories: ['Health', 'Lifestyle'],
    pricing: 'Freemium',
    source: 'thataicollection',
    image: 'https://picsum.photos/seed/16/600/400',
    imageHint: 'health wellness'
  },
  {
    id: 'interiorai',
    name: 'InteriorAI',
    description: 'Redesign your room with AI-generated interior design concepts.',
    url: '#',
    categories: ['Design', 'Lifestyle'],
    pricing: 'Freemium',
    source: 'ai-collection',
    image: 'https://picsum.photos/seed/17/600/400',
    imageHint: 'living room'
  },
  {
    id: 'storyforge',
    name: 'StoryForge',
    description: 'Collaborative AI storytelling and world-building.',
    url: '#',
    categories: ['Writing', 'Gaming'],
    pricing: 'Free',
    source: 'thataicollection',
    image: 'https://picsum.photos/seed/18/600/400',
    imageHint: 'fantasy world'
  }
];

export const directories: Directory[] = [
  {
    id: 'futurepedia',
    name: 'Futurepedia',
    description: 'The largest AI tools directory, updated daily.',
    url: 'https://www.futurepedia.io/',
    domainRating: 80,
    categories: ['General AI Tools', 'Trending'],
    toolCount: 5000,
    source: 'top-ai-directories',
    verified: true,
    image: 'https://picsum.photos/seed/101/600/400',
    imageHint: 'futuristic library'
  },
  {
    id: 'toolpilot',
    name: 'ToolPilot',
    description: 'Discover, review, and rate the best AI tools.',
    url: '#',
    domainRating: 65,
    categories: ['General AI Tools', 'Reviews'],
    source: 'top-ai-directories',
    verified: true,
    image: 'https://picsum.photos/seed/102/600/400',
    imageHint: 'pilot cockpit'
  },
  {
    id: 'neilpatel',
    name: 'AI Tools by Neil Patel',
    description: 'The tools of the future to automate workflows, marketing and content creation.',
    url: '#',
    domainRating: 91,
    categories: ['Marketing', 'SEO'],
    source: 'top-ai-directories',
    verified: true,
    image: 'https://picsum.photos/seed/103/600/400',
    imageHint: 'marketing diagram'
  },
  {
    id: 'theresanaiforthat',
    name: "There's an AI For That",
    description: 'Discover the newest and best AI tools for any task.',
    url: '#',
    domainRating: 74,
    categories: ['General AI Tools', 'Discovery'],
    toolCount: 12000,
    source: 'top-ai-directories',
    verified: true,
    image: 'https://picsum.photos/seed/104/600/400',
    imageHint: 'discovery map'
  },
  {
    id: 'toolify',
    name: 'Toolify.ai',
    description: 'Discover the best AI websites & tools with a community-driven approach.',
    url: '#',
    domainRating: 71,
    categories: ['General AI Tools', 'Websites'],
    source: 'top-ai-directories',
    verified: true,
    image: 'https://picsum.photos/seed/105/600/400',
    imageHint: 'toolbox'
  },
  {
    id: 'nextaidirectory',
    name: 'The Next AI Directory',
    description: 'A curated and verified list of the top AI directories.',
    url: '#',
    categories: ['Meta', 'Directories'],
    toolCount: 121,
    source: 'thenextaidirectory.com',
    verified: true,
    image: 'https://picsum.photos/seed/106/600/400',
    imageHint: 'verified checkmark'
  },
  {
    id: 'grabon',
    name: 'Grabon AI Directory',
    description: 'The world’s best & largest directory of AI tools, with quality checks.',
    url: '#',
    categories: ['General AI Tools', 'Curated'],
    source: 'thenextaidirectory.com',
    verified: false,
    image: 'https://picsum.photos/seed/107/600/400',
    imageHint: 'shopping cart'
  },
  {
    id: 'aitrendytools',
    name: 'AItrendytools',
    description: 'Find a comprehensive list of AI tools for various purposes.',
    url: '#',
    categories: ['General AI Tools', 'Trending'],
    source: 'thenextaidirectory.com',
    verified: false,
    image: 'https://picsum.photos/seed/108/600/400',
    imageHint: 'trending chart'
  },
];

export const allCategories = {
  tools: [...new Set(tools.flatMap(t => t.categories))],
  directories: [...new Set(directories.flatMap(d => d.categories))],
};

export const allPricing: Array<Tool['pricing']> = ['Free', 'Freemium', 'Paid', 'Contact for pricing'];
