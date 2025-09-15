
'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    // Show first page
    if (currentPage > 3) {
      pageNumbers.push(1);
      if (currentPage > 4) {
        pageNumbers.push('...');
      }
    }

    // Show pages around current page
    for (let i = Math.max(1, currentPage - 2); i <= Math.min(totalPages, currentPage + 2); i++) {
      pageNumbers.push(i);
    }

    // Show last page
    if (currentPage < totalPages - 3) {
      if (currentPage < totalPages - 4) {
        pageNumbers.push('...');
      }
      pageNumbers.push(totalPages);
    }
    
    return pageNumbers.filter((v, i, a) => a.indexOf(v) === i);
  };
  
  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center space-x-2">
      <Link href={createPageURL(currentPage - 1)} passHref>
        <Button
          variant="outline"
          size="icon"
          disabled={currentPage <= 1}
          aria-label="Go to previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </Link>

      {renderPageNumbers().map((page, index) =>
        typeof page === 'number' ? (
          <Link href={createPageURL(page)} key={`${page}-${index}`} passHref>
            <Button
              variant={currentPage === page ? 'default' : 'outline'}
              size="icon"
              aria-label={`Go to page ${page}`}
            >
              {page}
            </Button>
          </Link>
        ) : (
          <span key={`ellipsis-${index}`} className="px-2 py-1">...</span>
        )
      )}

      <Link href={createPageURL(currentPage + 1)} passHref>
        <Button
          variant="outline"
          size="icon"
          disabled={currentPage >= totalPages}
          aria-label="Go to next page"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </Link>
    </nav>
  );
}
