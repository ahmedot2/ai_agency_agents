
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getSearchResults } from '@/app/actions';
import type { Tool, Directory } from '@/lib/types';
import { ToolCard } from '@/components/tool-card';
import { DirectoryCard } from '@/components/directory-card';
import { Loader2 } from 'lucide-react';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<(Tool | Directory)[]>([]);
  const [reasoning, setReasoning] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (query) {
        setLoading(true);
        const { results: searchResults, reasoning: searchReasoning } = await getSearchResults(query);
        setResults(searchResults);
        setReasoning(searchReasoning);
        setLoading(false);
      } else {
        setResults([]);
        setReasoning('');
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Search Results for &quot;{query}&quot;
        </h1>
        {reasoning && (
          <p className="text-muted-foreground mt-2 text-sm italic">
            {reasoning}
          </p>
        )}
      </header>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((item) => {
            if ('pricing' in item) { // It's a Tool
              return <ToolCard key={`tool-${item.id}`} tool={item} />;
            } else { // It's a Directory
              return <DirectoryCard key={`dir-${item.id}`} directory={item} />;
            }
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center bg-card p-8 rounded-lg border border-dashed h-full">
            <h3 className="text-xl font-semibold">No Results Found</h3>
            <p className="text-muted-foreground mt-2">We couldn&apos;t find anything matching your search.</p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center h-screen">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>}>
            <SearchResults />
        </Suspense>
    )
}
