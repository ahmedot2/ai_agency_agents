import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToolCard } from "@/components/tool-card";
import { DirectoryCard } from "@/components/directory-card";
import { SearchBar } from "@/components/search-bar";
import { tools, directories } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const featuredTools = tools.slice(0, 8);
  const featuredDirectories = directories.slice(0, 8);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <section className="text-center py-12 md:py-20">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Discover AI Tools & Directories
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          Your unified platform for the best AI tools and directories. Find what you need with AI-powered semantic search.
        </p>
        <div className="max-w-2xl mx-auto">
          <SearchBar />
        </div>
      </section>

      <Tabs defaultValue="tools" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px] mx-auto mb-8">
          <TabsTrigger value="tools">AI Tools</TabsTrigger>
          <TabsTrigger value="directories">AI Directories</TabsTrigger>
        </TabsList>
        <TabsContent value="tools">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
           <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/tools">
                Browse All Tools <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="directories">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredDirectories.map((dir) => (
              <DirectoryCard key={dir.id} directory={dir} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/directories">
                Browse All Directories <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
