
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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

  const faqItems = [
    {
      question: "What is AI AGENCY AGENTS?",
      answer: "AI AGENCY AGENTS is a comprehensive meta-directory designed to help you discover the best AI tools and AI directories available. Our platform aggregates a vast collection of resources, making it easy to find what you need with our AI-powered semantic search.",
    },
    {
      question: "How does the AI-powered search work?",
      answer: "Our semantic search understands the meaning and context behind your query, not just keywords. This allows it to deliver more relevant and accurate results, helping you find the perfect AI tool for your specific needs, even if you don't know the exact terms to search for.",
    },
    {
      question: "Are the tools and directories on this site vetted?",
      answer: "We aggregate tools and directories from various reputable public sources. While we don't individually vet every single tool, we provide metrics like Domain Rating (DR) for directories to help you gauge their authority. We are working on adding more community-based verification features.",
    },
    {
        question: "How often is the list of AI tools and directories updated?",
        answer: "Our lists are updated regularly by automatically pulling in data from multiple top-tier sources. This ensures you have access to the latest and most relevant AI tools and directories as they emerge."
    }
  ];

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

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-headline">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index + 1}`}>
                  <AccordionTrigger className="text-lg text-left">{item.question}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
