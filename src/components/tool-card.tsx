import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Tool, Pricing } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";

interface ToolCardProps {
  tool: Tool;
}

const getPricingVariant = (pricing: Pricing) => {
    switch (pricing) {
        case 'Free':
            return 'success';
        case 'Freemium':
            return 'warning';
        case 'Paid':
            return 'default';
        case 'Contact for pricing':
            return 'secondary';
        default:
            return 'secondary';
    }
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="aspect-[3/2] relative mb-4">
          <Image
            src={tool.image}
            alt={tool.name}
            fill
            className="object-cover rounded-md"
            data-ai-hint={tool.imageHint}
          />
        </div>
        <CardTitle className="text-lg leading-tight">{tool.name}</CardTitle>
        <div className="flex flex-wrap gap-2 pt-2">
            <Badge variant={getPricingVariant(tool.pricing)}>{tool.pricing}</Badge>
            {tool.categories.slice(0, 2).map(cat => (
                <Badge key={cat} variant="outline">{cat}</Badge>
            ))}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{tool.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full" variant="outline">
          <Link href={tool.url} target="_blank" rel="noopener noreferrer">
            Visit Tool
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
