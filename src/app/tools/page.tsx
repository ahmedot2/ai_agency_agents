import { tools, allCategories } from "@/lib/data";
import { ToolCard } from "@/components/tool-card";
import { FilterControls } from "@/components/filter-controls";
import { Pagination } from "@/components/pagination";
import type { Tool, Pricing } from "@/lib/types";

export const metadata = {
  title: "Browse AI Tools | AI AGENCY AGENTS",
  description: "Search and filter through thousands of AI tools.",
};

const ITEMS_PER_PAGE = 12;

interface ToolsPageProps {
  searchParams: {
    category?: string | string[];
    pricing?: string | string[];
    page?: string;
  };
}

export default function ToolsPage({ searchParams }: ToolsPageProps) {
  const selectedCategories = typeof searchParams.category === 'string' ? [searchParams.category] : searchParams.category || [];
  const selectedPricings = typeof searchParams.pricing === 'string' ? [searchParams.pricing] : searchParams.pricing || [];

  const filteredTools = tools.filter((tool: Tool) => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.some(cat => tool.categories.includes(cat));
    const pricingMatch = selectedPricings.length === 0 || selectedPricings.includes(tool.pricing);
    return categoryMatch && pricingMatch;
  });

  const currentPage = Number(searchParams.page) || 1;
  const totalPages = Math.ceil(filteredTools.length / ITEMS_PER_PAGE);
  const paginatedTools = filteredTools.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">AI Tools</h1>
        <p className="text-muted-foreground mt-2">
          Explore our extensive catalog of AI tools. Use the filters to find exactly what you need.
        </p>
      </header>
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <FilterControls />
        </aside>
        <main className="w-full md:w-3/4 lg:w-4/5">
          {paginatedTools.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center bg-card p-8 rounded-lg border border-dashed h-full">
                <h3 className="text-xl font-semibold">No Tools Found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your filters to find more results.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
