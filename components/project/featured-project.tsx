import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  CalendarDays,
  ExternalLink,
  Github,
  Star,
  Code,
  Database,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
import Link from "next/link";

// Featured Project Card Component
export default function FeaturedProjectCard({ project }: { project: any }) {
  const formattedDate = formatDistanceToNow(new Date(project.createdAt), {
    addSuffix: true,
    locale: id,
  });

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-2 border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                <Star className="h-3 w-3 mr-1" />
                Featured
              </Badge>
              <Badge variant="outline" className="capitalize">
                {project.type.replace("_", " ").toLowerCase()}
              </Badge>
            </div>
            <CardTitle className="text-2xl group-hover:text-primary transition-colors">
              {project.title}
            </CardTitle>
          </div>
          <Avatar className="h-10 w-10">
            <AvatarImage src={project.author.image || ""} />
            <AvatarFallback>{project.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>
        <CardDescription className="text-lg line-clamp-2">
          {project.description}
        </CardDescription>
      </CardHeader>

      {project.thumbnail && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background/60 to-transparent" />
        </div>
      )}

      <CardContent className="pt-4">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.slice(0, 4).map((tech: string, index: number) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{project.techStack.length - 4} more
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1">
            {project.type === "FULLSTACK" ? (
              <Code className="h-4 w-4" />
            ) : (
              <Database className="h-4 w-4" />
            )}
            <span className="capitalize">
              {project.type.replace("_", " ").toLowerCase()}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        {project.githubUrl && (
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4 mr-2" />
              Code
            </Link>
          </Button>
        )}
        {project.demoUrl && (
          <Button className="flex-1" size="sm" asChild>
            <Link
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
