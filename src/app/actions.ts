'use server';

// import { semanticSearchWithReasoning } from '@/ai/flows/semantic-search-with-reasoning';
import { tools, directories } from '@/lib/data';
import type { Tool, Directory } from '@/lib/types';

const allItems = [...tools.map(t => ({...t, type: 'tool'})), ...directories.map(d => ({...d, type: 'directory'}))];

export async function getSearchResults(query: string): Promise<{ results: (Tool | Directory)[]; reasoning: string; }> {
  if (!query) {
    return { results: [], reasoning: '' };
  }
  
  const lowercasedQuery = query.toLowerCase();
  const searchResults = allItems.filter(item => 
    (item.name && item.name.toLowerCase().includes(lowercasedQuery)) || 
    (item.description && item.description.toLowerCase().includes(lowercasedQuery))
  );

  return {
    results: searchResults,
    reasoning: "Displaying results based on local data. AI-powered search is currently disabled.",
  };
}
