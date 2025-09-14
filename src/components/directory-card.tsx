import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Directory } from "@/lib/types";
import { ArrowUpRight, CheckCircle, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface DirectoryCardProps {
  directory: Directory;
}

export function DirectoryCard({ directory }: DirectoryCardProps) {

  const getStarRating = (dr: number | null | undefined): number => {
    if (dr === null || dr === undefined) return 0;
    if (dr >= 80) return 5;
    if (dr >= 60) return 4;
    if (dr >= 40) return 3;
    if (dr >= 20) return 2;
    if (dr > 0) return 1;
    return 0;
  };
  
  const getRatingColor = (dr: number | null | undefined) => {
    if (dr === null || dr === undefined) return "text-muted-foreground";
    if (dr >= 80) return "text-green-600";
    if (dr >= 60) return "text-green-500";
    if (dr >= 40) return "text-yellow-500";
    if (dr >= 20) return "text-orange-500";
    return "text-red-500";
  };

  const starRating = getStarRating(directory.domainRating);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="aspect-[3/2] relative mb-4">
          <Image
            src={directory.image}
            alt={directory.name}
            fill
            className="object-cover rounded-md"
            data-ai-hint={directory.imageHint}
          />
        </div>
         <div className="flex justify-between items-start">
          <div className="flex-grow">
            <CardTitle className="text-lg leading-tight pr-4">{directory.name}</CardTitle>
          </div>
          {directory.domainRating != null && (
            <div className={cn("text-sm font-bold whitespace-nowrap", getRatingColor(directory.domainRating))}>
              DR: {directory.domainRating}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 items-center pt-2">
            {directory.domainRating != null && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < starRating ? "text-yellow-400 fill-yellow-400" : "text-gray-300 dark:text-gray-600"
                    )}
                  />
                ))}
              </div>
            )}
            {directory.verified && (
                <Badge variant="default" className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" /> Verified
                </Badge>
            )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{directory.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full" variant="outline">
          <Link href={directory.url} target="_blank" rel="noopener noreferrer">
            Visit Directory
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
