"use client";

import * as React from "react";
import { Search, Clock, FileText, User, Command } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";

export function SearchDialog() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const recentSearches = [
    {
      id: 1,
      title: "React Server Components",
      type: "Article",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      id: 2,
      title: "Portfolio Projects",
      type: "Project",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      id: 3,
      title: "Contact Information",
      type: "Page",
      icon: <User className="h-4 w-4" />,
    },
  ];

  const searchCategories = [
    {
      title: "Projects",
      items: [
        {
          id: 1,
          title: "E-commerce Platform",
          description: "Fullstack with Next.js & Stripe",
        },
        {
          id: 2,
          title: "Design System",
          description: "Component library & documentation",
        },
        {
          id: 3,
          title: "AI Dashboard",
          description: "Real-time analytics & metrics",
        },
      ],
    },
    {
      title: "Articles",
      items: [
        {
          id: 4,
          title: "React Performance Tips",
          description: "Optimization techniques",
        },
        {
          id: 5,
          title: "TypeScript Best Practices",
          description: "Type safety patterns",
        },
      ],
    },
    {
      title: "Pages",
      items: [
        { id: 6, title: "About Me", description: "Background & experience" },
        { id: 7, title: "Contact", description: "Get in touch" },
      ],
    },
  ];

  return (
    <div className="w-full max-w-md">
      {/* Search Button - Responsive */}
      <Button
        variant="outline"
        className="relative h-9 w-full sm:w-64 justify-start rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-background/80 transition-all duration-200 shadow-sm"
        onClick={() => setOpen(true)}
      >
        <Search className="h-4 w-4 text-muted-foreground mr-2 shrink-0" />
        <span className="text-sm text-muted-foreground font-normal hidden sm:inline truncate">
          Search projects, articles...
        </span>
        <div className="ml-auto flex items-center gap-0.5 shrink-0">
          <kbd className="inline-flex h-5 min-w-5 items-center justify-center px-1.5 rounded bg-muted/80 border border-border/60 text-[10px] font-medium text-muted-foreground">
            <Command className="h-3 w-3" />
          </kbd>
          <kbd className="inline-flex h-5 min-w-5 items-center justify-center px-1.5 rounded bg-muted/80 border border-border/60 text-[10px] font-medium text-muted-foreground">
            K
          </kbd>
        </div>
      </Button>

      {/* Command Dialog */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <div className="relative">
          <CommandInput
            placeholder="Type a command or search..."
            className="h-12 border-0 focus:ring-0 text-base px-4"
          />
        </div>

        {/* Hide scrollbar but keep scrolling functionality */}
        <CommandList className="max-h-150 overflow-y-auto scrollbar-none">
          <style jsx global>{`
            .scrollbar-none {
              scrollbar-width: none; /* Firefox */
              -ms-overflow-style: none; /* IE and Edge */
            }
            .scrollbar-none::-webkit-scrollbar {
              display: none; /* Chrome, Safari and Opera */
            }
          `}</style>

          <CommandEmpty className="py-8 text-center">
            <div className="flex flex-col items-center justify-center gap-2">
              <Search className="h-10 w-10 text-muted-foreground/40" />
              <p className="text-sm font-medium text-foreground">
                No results found
              </p>
              <p className="text-xs text-muted-foreground">
                Try searching for something else
              </p>
            </div>
          </CommandEmpty>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <CommandGroup heading="Recent Searches" className="px-2 py-2">
              {recentSearches.map((item) => (
                <CommandItem
                  key={item.id}
                  value={item.title}
                  className="flex items-center justify-between px-3 py-2.5 cursor-pointer rounded-md aria-selected:bg-accent hover:bg-accent/50 transition-colors"
                  onSelect={() => console.log(`Selected: ${item.title}`)}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary shrink-0">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-sm truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {item.type}
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs ml-2 shrink-0">
                    Recent
                  </Badge>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {/* Search Categories */}
          {searchCategories.map((category, index) => (
            <React.Fragment key={category.title}>
              {(index > 0 || recentSearches.length > 0) && (
                <CommandSeparator className="my-1" />
              )}
              <CommandGroup heading={category.title} className="px-2 py-2">
                {category.items.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={item.title}
                    className="flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded-md aria-selected:bg-accent hover:bg-accent/50 transition-colors"
                    onSelect={() => console.log(`Selected: ${item.title}`)}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 shrink-0">
                      {category.title === "Projects" && (
                        <FileText className="h-4 w-4 text-primary" />
                      )}
                      {category.title === "Articles" && (
                        <FileText className="h-4 w-4 text-primary" />
                      )}
                      {category.title === "Pages" && (
                        <User className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-sm truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {item.description}
                      </div>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </React.Fragment>
          ))}

          {/* Footer with keyboard shortcuts */}
          <div className="border-t bg-muted/50 backdrop-blur-sm p-3 sticky bottom-0">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <kbd className="inline-flex h-5 min-w-5 items-center justify-center px-1.5 rounded bg-background border border-border/80 text-[10px] font-medium">
                    ↑↓
                  </kbd>
                  <span className="hidden sm:inline">navigate</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="inline-flex h-5 min-w-5 items-center justify-center px-1.5 rounded bg-background border border-border/80 text-[10px] font-medium">
                    ↵
                  </kbd>
                  <span className="hidden sm:inline">select</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="inline-flex h-5 min-w-6 items-center justify-center px-1.5 rounded bg-background border border-border/80 text-[10px] font-medium">
                  ESC
                </kbd>
                <span className="hidden sm:inline">close</span>
              </div>
            </div>
          </div>
        </CommandList>
      </CommandDialog>
    </div>
  );
}
