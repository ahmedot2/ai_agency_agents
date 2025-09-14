'use server';

import { semanticSearchWithReasoning } from '@/ai/flows/semantic-search-with-reasoning';
import { tools, directories } from '@/lib/data';
import type { Tool, Directory } from '@/lib/types';

const allItems = [...tools.map(t => ({...t, type: 'tool'})), ...directories.map(d => ({...d, type: 'directory'}))];

export async function getSearchResults(query: string): Promise<{ results: (Tool | Directory)[]; reasoning: string; }> {
  if (!query) {
    return { results: [], reasoning: '' };
  }
  
  try {
    const aiResponse = await semanticSearchWithReasoning({ query });
    
    // Normalize names for better matching
    const allItemsMap = new Map(allItems.map(item => [item.name.toLowerCase().trim(), item]));

    const foundItems = aiResponse.results
      .map(itemName => {
        const normalizedItemName = itemName.toLowerCase().trim();
        return allItemsMap.get(normalizedItemName);
      })
      .filter((item): item is Tool | Directory => !!item);

    return {
      results: foundItems,
      reasoning: aiResponse.reasoning,
    };
  } catch (error) {
    console.error("Error in semantic search:", error);
    return {
      results: [],
      reasoning: "An error occurred during the search. Please try again.",
    };
  }
}
