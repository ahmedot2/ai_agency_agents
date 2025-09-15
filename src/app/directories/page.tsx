import { directories } from "@/lib/data";
import { DirectoryCard } from "@/components/directory-card";
import { FilterControls } from "@/components/filter-controls";
import { Pagination } from "@/components/pagination";
import type { Directory } from "@/lib/types";

export const metadata = {
  title: "Browse AI Directories | AI AGENCY AGENTS",
  description: "Discover the best directories for finding AI tools.",
};

const ITEMS_PER_PAGE = 12;

interface DirectoriesPageProps {
  searchParams: {
    category?: string | string[];
    verified?: "true" | "false";
    page?: string;
  };
}

export default function DirectoriesPage({ searchParams }: DirectoriesPageProps) {
  const selectedCategories = typeof searchParams.category === 'string' ? [searchParams.category] : searchParams.category || [];
  const selectedVerified = searchParams.verified;

  const filteredDirectories = directories.filter((dir: Directory) => {
    const categoryMatch = selectedCategories.length === 0 || (dir.categories && selectedCategories.some(cat => dir.categories.includes(cat)));
    const verifiedMatch = !selectedVerified || (selectedVerified === 'true' && dir.verified) || (selectedVerified === 'false' && !dir.verified);
    return categoryMatch && verifiedMatch;
  });
  
  const currentPage = Number(searchParams.page) || 1;
  const totalPages = Math.ceil(filteredDirectories.length / ITEMS_PER_PAGE);
  const paginatedDirectories = filteredDirectories.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );


  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">AI Directories</h1>
        <p className="text-muted-foreground mt-2">
          Explore our meta-directory of AI tool directories.
        </p>
      </header>
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <FilterControls isDirectoryPage />
        </aside>
        <main className="w-full md:w-3/4 lg:w-4/5">
          {paginatedDirectories.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedDirectories.map((dir) => (
                  <DirectoryCard key={dir.id} directory={dir} />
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
                <h3 className="text-xl font-semibold">No Directories Found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your filters to find more results.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
