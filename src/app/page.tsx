
'use client';

import { useState } from 'react';
import { ToolCard } from "@/components/tool-card";
import { DirectoryCard } from "@/components/directory-card";
import { SearchBar } from "@/components/search-bar";
import { tools, directories } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import GradientText from "@/components/gradient-text";
import GooeyNav from '@/components/gooey-nav';
import DecryptedText from '@/components/decrypted-text';

export default function HomePage() {
  const featuredTools = tools.slice(0, 8);
  const featuredDirectories = directories.slice(0, 8);
  const [activeTab, setActiveTab] = useState('tools');

  const navItems = [
    { label: "AI Tools" },
    { label: "AI Directories" },
  ];
  
  const handleTabChange = (index: number) => {
    setActiveTab(index === 0 ? 'tools' : 'directories');
  };

  return (
    <>
      <section className="relative h-[80vh] flex items-end justify-center text-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="relative z-20 container mx-auto px-4 text-white pb-24">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 font-headline">
            <GradientText
              colors={['#29ABE2', '#FF9933', '#29ABE2']}
              animationSpeed={10}
            >
              Discover AI Tools & Directories
            </GradientText>
          </h1>
          <div className="max-w-2xl mx-auto">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline text-warning">AI AGENCY AGENTS</h2>
            <div className="text-xl md:text-2xl text-foreground/90 max-w-3xl mx-auto">
                <DecryptedText
                    text="Your unified platform for the best AI tools and directories. Find what you need with AI-powered semantic search."
                    animateOn="view"
                    revealDirection="center"
                />
            </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="w-full flex justify-center mb-8">
            <GooeyNav items={navItems} onTabChange={handleTabChange} />
        </div>
        {activeTab === 'tools' && (
            <div>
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
            </div>
        )}
        {activeTab === 'directories' && (
            <div>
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
            </div>
        )}
      </div>
    </>
  );
}
