import { BlogPost } from "@/types/blogs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { CalendarDays, Clock, Eye, Tag } from "lucide-react";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { formatDate } from "@/utils/format";
import Link from "next/link";
import { Button } from "../ui/button";

// Komponen Blog Card yang reusable
export default function BlogCard({ blog }: { blog: BlogPost }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02] h-full p-0">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
          {blog.coverImage ? (
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Tag className="h-16 w-16 text-primary/30" />
            </div>
          )}
          <div className="absolute top-3 left-3">
            <Badge
              variant="secondary"
              className="bg-white/90 backdrop-blur-sm text-gray-800"
            >
              {blog.category.name}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={blog.author.image || undefined} />
              <AvatarFallback className="bg-primary/10 text-primary">
                {blog.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{blog.author.name}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4 mr-1" />
            {formatDate(blog.createdAt)}
          </div>
        </div>
        <CardTitle className="mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          <Link href={`/blog/${blog.slug}`} className="hover:underline">
            {blog.title}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-3 mb-4">
          {blog.excerpt}
        </CardDescription>
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags.slice(0, 3).map((tag) => (
            <Badge key={tag.id} variant="outline" className="text-xs">
              {tag.name}
            </Badge>
          ))}
          {blog.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{blog.tags.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4 mb-4">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center">
            <Eye className="h-4 w-4 mr-1" />
            {blog.views.toLocaleString()} views
          </div>
          {blog.readTime && (
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {blog.readTime} min read
            </div>
          )}
        </div>
        <Button size="sm" variant="ghost" asChild>
          <Link href={`/blog/${blog.slug}`}>Read More</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
