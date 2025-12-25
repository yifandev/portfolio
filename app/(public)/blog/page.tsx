import { cacheLife } from "next/cache";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tag } from "lucide-react";
import prisma from "@/prisma/db";
import { BlogPost } from "@/types/blogs";
import BlogCard from "@/components/blog/blog-card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

// Komponen utama Blog Page dengan caching
export default async function BlogPage() {
  "use cache";
  cacheLife("hours");

  try {
    // Ambil data blog dari database dengan Prisma
    const blogPosts: BlogPost[] = await prisma.blog.findMany({
      where: {
        status: "PUBLISHED",
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        category: {
          select: {
            id: true,
            name: true,
          },
        },
        tags: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 12, // Limit jumlah post
    });

    // Ambil kategori untuk filter
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { blogs: true },
        },
      },
    });

    return (
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="container relative px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Blog & <span className="text-primary">Articles</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Insights, tutorials, and thoughts on technology, development,
                and more
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {categories.map((category) => (
                  <Badge
                    key={category.id}
                    variant="secondary"
                    className="px-4 py-2 cursor-pointer hover:bg-secondary/80 transition-colors"
                  >
                    {category.name}
                    <span className="ml-2 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">
                      {category._count.blogs}
                    </span>
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            {blogPosts.length > 0 ? (
              <>
                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {blogPosts.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                  ))}
                </div>

                {/* Stats Section */}
                <div className="mt-16 pt-8 border-t">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-3xl font-bold text-primary">
                          {blogPosts.length}
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Total Articles
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-3xl font-bold text-primary">
                          {blogPosts
                            .reduce((acc, blog) => acc + blog.views, 0)
                            .toLocaleString()}
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Total Views
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-3xl font-bold text-primary">
                          {
                            new Set(blogPosts.map((blog) => blog.author.id))
                              .size
                          }
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Authors
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-3xl font-bold text-primary">
                          {
                            new Set(
                              blogPosts.flatMap((blog) =>
                                blog.tags.map((tag) => tag.id)
                              )
                            ).size
                          }
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Unique Tags
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </>
            ) : (
              <Empty className="py-12 md:py-24">
                <EmptyHeader>
                  <EmptyMedia variant="icon" className="bg-primary/10">
                    <Tag className="h-8 w-8 text-primary" />
                  </EmptyMedia>
                  <EmptyTitle className="text-2xl font-semibold">
                    No articles published yet
                  </EmptyTitle>
                  <EmptyDescription className="text-base">
                    We're working on creating amazing content for you.
                    <br />
                    Check back soon or subscribe to get notified!
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="gap-2">
                      <Tag className="h-4 w-4" />
                      Subscribe for Updates
                    </Button>
                    <Button size="lg" variant="outline">
                      Explore Other Content
                    </Button>
                  </div>
                </EmptyContent>
              </Empty>
            )}
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Empty className="max-w-md">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-destructive/10">
              <Tag className="h-8 w-8 text-destructive" />
            </EmptyMedia>
            <EmptyTitle className="text-xl font-semibold">
              Error Loading Content
            </EmptyTitle>
            <EmptyDescription>
              There was an issue loading the blog posts. Please try again later.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => window.location.reload()} className="w-full">
              Retry Loading
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    );
  }
}
