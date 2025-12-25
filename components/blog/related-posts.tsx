// components/blog/related-posts.tsx
import { BlogPost } from "@/types/blogs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { formatDate } from "@/utils/format";

interface RelatedPostsProps {
  posts: BlogPost[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Link key={post.id} href={`/blog/${post.slug}`}>
          <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
            <CardContent className="p-4">
              <h4 className="font-semibold line-clamp-2 mb-2 hover:text-primary transition-colors">
                {post.title}
              </h4>
              <div className="flex items-center text-sm text-muted-foreground gap-2">
                <CalendarDays className="h-3 w-3" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
