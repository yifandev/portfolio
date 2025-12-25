"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Import usePathname
import { ArrowRight, Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import { SearchDialog } from "./SearchBar";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname(); // Dapatkan path saat ini

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", badge: null },
    { name: "Project", href: "/project", badge: null },
    { name: "Blog", href: "/blog", badge: null },
    { name: "About", href: "/about", badge: null },
    { name: "Repository", href: "/repository", badge: "New" },
    { name: "Contact", href: "/contact", badge: null },
  ];

  // Fungsi untuk mengecek apakah link sedang aktif
  const isActive = (href: string) => {
    // Jika href adalah "/", hanya aktif ketika pathname adalah "/"
    if (href === "/") {
      return pathname === href;
    }
    // Untuk halaman lain, cek apakah pathname dimulai dengan href
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-border/40 bg-linear-to-b from-background/95 via-background/90 to-background/85 backdrop-blur-xl supports-backdrop-filter:bg-background/60 shadow-lg shadow-black/5"
          : "bg-linear-to-b from-background/90 via-background/80 to-background/70 backdrop-blur-lg"
      }`}
    >
      <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo dengan desain modern */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-primary via-primary/90 to-primary/70 shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-all duration-500 group-hover:scale-105">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
              <div className="absolute inset-0 rounded-xl bg-linear-to-t from-white/10 to-transparent" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                YifanDev
              </span>
              <span className="text-xs text-muted-foreground font-medium tracking-wide">
                Mobile & Web developer
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Button
                key={link.name}
                variant="ghost"
                size="sm"
                asChild
                className={`relative h-10 px-4 font-medium transition-all duration-200 group ${
                  active
                    ? "text-foreground bg-primary/10"
                    : "text-foreground/80 hover:text-foreground hover:bg-transparent"
                }`}
              >
                <Link href={link.href} className="flex items-center gap-2">
                  <span className="relative">
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 w-full h-0.5 bg-linear-to-r from-primary to-primary/60 transform transition-transform duration-300 origin-left ${
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </span>
                  {link.badge && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] rounded-full font-medium ${
                        link.badge === "New"
                          ? "bg-linear-to-r from-green-500 to-emerald-600 text-white"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </Link>
              </Button>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-3">
          <SearchDialog />

          {/* Theme Toggle */}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          {/* Let's Talk Button - Modern Version */}
          <Button
            asChild
            size="sm"
            variant="default"
            className="hidden rounded-full sm:inline-flex h-10 px-6 bg-linear-to-r from-primary via-primary to-primary/90 dark:from-primary/90 dark:via-primary dark:to-primary 
    hover:bg-linear-to-l hover:from-primary hover:via-primary hover:to-primary/90
    dark:hover:from-primary dark:hover:via-primary/90 dark:hover:to-primary
    shadow-lg shadow-primary/20 hover:shadow-primary/30 dark:shadow-primary/10 dark:hover:shadow-primary/20 
    backdrop-blur-sm border border-primary/20 dark:border-primary/30
    transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group
    relative overflow-hidden before:absolute before:inset-0 before:bg-linear-to-r before:from-white/10 before:to-transparent before:translate-x-full before:transition-transform before:duration-500 hover:before:translate-x-full"
          >
            <Link
              href="/contact"
              className="flex items-center gap-2 relative z-10"
            >
              <span className="font-medium tracking-wide">Let's Talk</span>
              <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </span>
            </Link>
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-10 w-10 hover:bg-accent/50 transition-all duration-200 relative"
                aria-label="Toggle menu"
              >
                <Menu className="h-5 w-5" />
                <div className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-primary/60 animate-pulse" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[320px] sm:w-96 border-l border-border/40 bg-background/95 backdrop-blur-xl p-0"
            >
              {/* SheetTitle untuk aksesibilitas (hidden) */}
              <SheetTitle className="sr-only">
                Mobile Navigation Menu
              </SheetTitle>

              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <SheetHeader className="px-6 pb-6 border-b border-border/40">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-primary via-primary/80 to-primary/60">
                      <Sparkles className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">YifanDev</p>
                      <p className="text-xs text-muted-foreground font-medium">
                        Mobile & Web developer
                      </p>
                    </div>
                  </div>
                </SheetHeader>

                {/* Mobile Navigation */}
                <div className="flex-1 py-6 px-4">
                  <nav className="space-y-1">
                    {navLinks.map((link) => {
                      const active = isActive(link.href);
                      return (
                        <SheetClose key={link.name} asChild>
                          <Button
                            variant="ghost"
                            className={`w-full justify-between h-12 px-4 text-base font-medium transition-all duration-200 group ${
                              active
                                ? "text-foreground bg-primary/10"
                                : "text-foreground/80 hover:text-foreground hover:bg-accent/50"
                            }`}
                            asChild
                          >
                            <Link href={link.href}>
                              <span>{link.name}</span>
                              <div className="flex items-center gap-2">
                                {link.badge && (
                                  <span
                                    className={`px-2 py-0.5 text-xs rounded-full ${
                                      link.badge === "New"
                                        ? "bg-linear-to-r from-green-500 to-emerald-600 text-white"
                                        : "bg-primary/10 text-primary"
                                    }`}
                                  >
                                    {link.badge}
                                  </span>
                                )}
                                <span
                                  className={`opacity-0 transition-opacity ${
                                    active
                                      ? "opacity-100 text-primary"
                                      : "group-hover:opacity-100"
                                  }`}
                                >
                                  <ArrowRight />
                                </span>
                              </div>
                            </Link>
                          </Button>
                        </SheetClose>
                      );
                    })}
                  </nav>
                </div>

                {/* Mobile Footer */}
                <SheetFooter className="px-6 pt-6 border-t border-border/40 space-y-6">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-sm font-medium text-muted-foreground">
                      Dark & Light
                    </span>
                    <ThemeToggle />
                  </div>
                  <SheetClose asChild>
                    <Button
                      className="w-full bg-linear-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/25 transition-all duration-300"
                      asChild
                    >
                      <Link
                        href="#contact"
                        className="flex items-center justify-center gap-2"
                      >
                        <span>Let's Talk</span>
                        <ArrowRight className=" animate-pulse" />
                      </Link>
                    </Button>
                  </SheetClose>
                </SheetFooter>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
