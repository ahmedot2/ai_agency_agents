'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { getSearchResults } from '@/app/actions';
import type { Tool, Directory } from '@/lib/types';
import { Loader2, Lightbulb } from 'lucide-react';
import { ToolCard } from './tool-card';
import { DirectoryCard } from './directory-card';
import { ScrollArea } from './ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<(Tool | Directory)[]>([]);
  const [reasoning, setReasoning] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const debouncedQuery = useDebounce(query, 500);
  const inputRef = useRef<HTMLInputElement>(null);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery) {
      setResults([]);
      setReasoning('');
      setIsLoading(false);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    setIsOpen(true);
    const { results: searchResults, reasoning: searchReasoning } = await getSearchResults(searchQuery);
    setResults(searchResults);
    setReasoning(searchReasoning);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    performSearch(debouncedQuery);
  }, [debouncedQuery, performSearch]);
  
  const isTool = (item: Tool | Directory): item is Tool => 'pricing' in item;

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="relative">
          <Input
            ref={inputRef}
            type="search"
            placeholder="e.g., 'best video editing tools like CapCut'"
            className="w-full text-base h-12 pl-4 pr-12 rounded-full shadow-lg"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {isLoading && <Loader2 className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-muted-foreground" />}
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <ScrollArea className="max-h-[50vh] p-4">
          {reasoning && (
             <Alert className="mb-4 bg-primary/10 border-primary/20">
              <Lightbulb className="h-4 w-4 text-primary" />
              <AlertTitle className="text-primary font-semibold">AI Reasoning</AlertTitle>
              <AlertDescription className="text-primary/90">
                {reasoning}
              </AlertDescription>
            </Alert>
          )}

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((item) => 
                isTool(item) ? (
                  <ToolCard key={`tool-${item.id}`} tool={item} />
                ) : (
                  <DirectoryCard key={`dir-${item.id}`} directory={item} />
                )
              )}
            </div>
          ) : !isLoading && debouncedQuery ? (
             <div className="text-center py-8 text-muted-foreground">
              <p>No results found for &quot;{debouncedQuery}&quot;.</p>
              <p className="text-sm">Try a different search term.</p>
            </div>
          ) : !isLoading && !debouncedQuery ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Start typing to search for AI tools and directories.</p>
            </div>
          ) : null}
           {isLoading && (
             <div className="flex justify-center items-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
