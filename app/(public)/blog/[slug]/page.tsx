// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import {
  CalendarDays,
  Clock,
  Eye,
  User,
  Tag as TagIcon,
  ArrowLeft,
  Share2,
  Bookmark,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import prisma from "@/prisma/db";
import { formatDate } from "@/utils/format";
import Link from "next/link";
import BlogContentRenderer from "@/components/blog/blog-content-renderer";
import RelatedPosts from "@/components/blog/related-posts";
import { incrementBlogView } from "@/actions/blog-actions";

interface BlogDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Komponen halaman detail blog dengan caching
export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  "use cache";
  cacheLife("hours");

  try {
    // Unwrap params Promise
    const { slug } = await params;

    // Ambil data blog berdasarkan slug
    const blog = await prisma.blog.findUnique({
      where: {
        slug,
        status: "PUBLISHED",
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
            email: true,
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
    });

    // Jika blog tidak ditemukan
    if (!blog) {
      notFound();
    }

    // Increment view count (async)
    incrementBlogView(blog.id);

    // Ambil related posts berdasarkan kategori
    const relatedPosts = await prisma.blog.findMany({
      where: {
        categoryId: blog.categoryId,
        status: "PUBLISHED",
        NOT: {
          id: blog.id,
        },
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
      take: 3,
    });

    return (
      <div className="min-h-screen">
        {/* Hero Section dengan gambar cover */}
        <div className="relative">
          {blog.coverImage && (
            <div className="absolute inset-0 h-full overflow-hidden">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover opacity-10"
              />
            </div>
          )}

          <div className="container relative px-4 md:px-6 pt-8 pb-12">
            {/* Navigation */}
            <div className="mb-8">
              <Button variant="ghost" size="sm" asChild className="gap-2">
                <Link href="/blog">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Blog
                </Link>
              </Button>
            </div>

            {/* Header Content */}
            <div className="max-w-3xl mx-auto">
              {/* Category */}
              <div className="mb-4">
                <Badge variant="secondary" className="px-3 py-1">
                  {blog.category.name}
                </Badge>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                {blog.title}
              </h1>

              {/* Excerpt */}
              <p className="text-xl text-muted-foreground mb-8">
                {blog.excerpt}
              </p>

              {/* Meta Information */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 p-4 bg-card rounded-lg border">
                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={blog.author.image || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{blog.author.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {blog.author.email}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-4 w-4" />
                    <span>{formatDate(blog.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{blog.views.toLocaleString()} views</span>
                  </div>
                  {blog.readTime && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{blog.readTime} min read</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                <Button size="sm" variant="outline" className="gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
                <Button size="sm" variant="outline" className="gap-2">
                  <Bookmark className="h-4 w-4" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container px-4 md:px-6 pb-16 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Article Content */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-none">
                <CardContent className="pt-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {blog.tags.map((tag) => (
                      <Badge
                        key={tag.id}
                        variant="outline"
                        className="gap-1 px-3 py-1"
                      >
                        <TagIcon className="h-3 w-3" />
                        {tag.name}
                      </Badge>
                    ))}
                  </div>

                  {/* Content */}
                  <div className="prose prose-lg dark:prose-invert max-w-none">
                    <BlogContentRenderer content={blog.content} />
                  </div>

                  {/* Updated Info */}
                  <div className="mt-12 pt-6 border-t">
                    <p className="text-sm text-muted-foreground">
                      Last updated on {formatDate(blog.updatedAt)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Author Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">About the Author</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={blog.author.image || undefined} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        <User className="h-6 w-6" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{blog.author.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {blog.author.email}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Author of this article. Check out more posts by this author.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    View All Articles
                  </Button>
                </CardContent>
              </Card>

              {/* Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Article Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Views</span>
                    <span className="font-semibold">
                      {blog.views.toLocaleString()}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reading Time</span>
                    <span className="font-semibold">
                      {blog.readTime || "N/A"} min
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Published</span>
                    <span className="font-semibold">
                      {formatDate(blog.createdAt)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <Badge variant="secondary">{blog.category.name}</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Related Articles</CardTitle>
                    <CardDescription>
                      More from {blog.category.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <RelatedPosts posts={relatedPosts} />
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Comments Section (Optional - bisa diimplementasi kemudian) */}
          <div className="mt-16 pt-8 border-t">
            <Tabs defaultValue="comments" className="max-w-3xl mx-auto">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="comments">Comments (0)</TabsTrigger>
                <TabsTrigger value="discussion">Discussion</TabsTrigger>
              </TabsList>
              <TabsContent value="comments" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Comments</CardTitle>
                    <CardDescription>
                      Be the first to comment on this article
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">
                        Comments are not yet available
                      </p>
                      <Button>Enable Comments</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="discussion">
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground text-center py-8">
                      Discussion feature coming soon
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching blog post:", error);
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-destructive">
              Error Loading Article
            </CardTitle>
            <CardDescription>
              There was an issue loading this blog post. Please try again later.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button asChild variant="outline">
                <Link href="/blog">Back to Blog</Link>
              </Button>
              <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
}

// Generate static params untuk SSG
export async function generateStaticParams() {
  const blogs = await prisma.blog.findMany({
    where: {
      status: "PUBLISHED",
    },
    select: {
      slug: true,
    },
  });

  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

// Metadata untuk SEO
export async function generateMetadata({ params }: BlogDetailPageProps) {
  // Unwrap params Promise
  const { slug } = await params;

  const blog = await prisma.blog.findUnique({
    where: {
      slug,
    },
    select: {
      title: true,
      excerpt: true,
      coverImage: true,
      author: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!blog) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      images: blog.coverImage ? [blog.coverImage] : [],
      authors: [blog.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: blog.coverImage ? [blog.coverImage] : [],
    },
  };
}
