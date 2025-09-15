'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { allCategories, allPricing } from '@/lib/data';
import { Button } from './ui/button';
import { X } from 'lucide-react';

interface FilterControlsProps {
  isDirectoryPage?: boolean;
}

export function FilterControls({ isDirectoryPage = false }: FilterControlsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleFilterChange = useCallback((type: string, value: string) => {
    const currentParams = new URLSearchParams(Array.from(searchParams.entries()));
    const allValues = currentParams.getAll(type);

    if (allValues.includes(value)) {
      // If the value is already there, remove it
      const newValues = allValues.filter((v) => v !== value);
      currentParams.delete(type);
      newValues.forEach(v => currentParams.append(type, v));
    } else {
      // If the value is not there, add it
      currentParams.append(type, value);
    }
    
    currentParams.set('page', '1');
    router.push(`${pathname}?${currentParams.toString()}`);
  }, [searchParams, pathname, router]);

  const handleRadioChange = useCallback((type: string, value: string) => {
    const currentParams = new URLSearchParams(Array.from(searchParams.entries()));
    if(currentParams.get(type) === value) {
        currentParams.delete(type);
    } else {
        currentParams.set(type, value);
    }
    currentParams.set('page', '1');
    router.push(`${pathname}?${currentParams.toString()}`);
  }, [searchParams, pathname, router]);


  const clearFilters = () => {
    router.push(pathname);
  };
  
  const hasActiveFilters = (() => {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.delete('page');
    return params.toString().length > 0;
  })();

  const categories = isDirectoryPage ? allCategories.directories : allCategories.tools;

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-lg">Filters</CardTitle>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear
            <X className="w-4 h-4 ml-2" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold mb-3">Categories</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`cat-${category}`}
                  checked={searchParams.getAll('category').includes(category)}
                  onCheckedChange={() => handleFilterChange('category', category)}
                />
                <Label htmlFor={`cat-${category}`} className="font-normal cursor-pointer">
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {isDirectoryPage ? (
          <div>
            <h4 className="font-semibold mb-3">Status</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="verified-true"
                  checked={searchParams.get('verified') === 'true'}
                  onCheckedChange={() => handleRadioChange('verified', 'true')}
                />
                <Label htmlFor="verified-true" className="font-normal cursor-pointer">
                  Verified
                </Label>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <h4 className="font-semibold mb-3">Pricing</h4>
            <div className="space-y-2">
              {allPricing.map((pricing) => (
                <div key={pricing} className="flex items-center space-x-2">
                  <Checkbox
                    id={`price-${pricing}`}
                    checked={searchParams.getAll('pricing').includes(pricing)}
                    onCheckedChange={() => handleFilterChange('pricing', pricing)}
                  />
                  <Label htmlFor={`price-${pricing}`} className="font-normal cursor-pointer">
                    {pricing}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
