import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Directory } from "@/lib/types";
import { ArrowUpRight, CheckCircle, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface DirectoryCardProps {
  directory: Directory;
}

export function DirectoryCard({ directory }: DirectoryCardProps) {

  const getDRBadgeClass = (dr: number) => {
    if (dr >= 70) {
      return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700/60 hover:bg-green-100";
    }
    if (dr >= 40) {
      return "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-700/60 hover:bg-yellow-100";
    }
    return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/50 dark:text-gray-300 dark:border-gray-700/60 hover:bg-gray-100";
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="aspect-[3/2] relative mb-4">
          <Image
            src={directory.image}
            alt={directory.name}
            fill
            className="object-cover rounded-t-lg"
            data-ai-hint={directory.imageHint}
          />
        </div>
        <CardTitle className="text-lg leading-tight">{directory.name}</CardTitle>
        <div className="flex flex-wrap gap-2 pt-2 items-center">
            {directory.domainRating != null && (
                <Badge variant="outline" className={cn("flex items-center gap-1 font-medium", getDRBadgeClass(directory.domainRating))}>
                    <Shield className="h-3 w-3" /> {directory.domainRating} DR
                </Badge>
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
