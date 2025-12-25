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
import { Github, Star, Clock, Layers, Eye } from "lucide-react";
import { LinkPreview } from "@/components/ui/link-preview";
import { ProjectCardProps } from "@/types/project";
import { formatDate } from "@/utils/format";

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full border-border/50 hover:border-primary/20">
      <CardHeader className="pb-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <Badge
              variant="outline"
              className="font-medium text-xs px-2 py-1 capitalize border-primary/20"
            >
              {project.type.replace("_", " ").toLowerCase()}
            </Badge>
            <CardTitle className="group-hover:text-primary transition-colors line-clamp-1 text-lg font-semibold">
              {project.title}
            </CardTitle>
          </div>
          {project.isFeatured && (
            <div className="relative" title="Featured Project">
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 drop-shadow-sm" />
            </div>
          )}
        </div>
        <CardDescription className="line-clamp-2 text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </CardDescription>
      </CardHeader>

      {project.thumbnail && (
        <div className="px-6">
          <div className="relative h-44 overflow-hidden rounded-lg border bg-muted/30">
            <div className="absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent z-10" />
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
        </div>
      )}

      <CardContent className="pt-5 grow">
        <div className="flex items-center gap-2 mb-3 text-xs text-muted-foreground">
          <Layers className="h-3.5 w-3.5" />
          <span className="font-medium">Tech Stack</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech: string, index: number) => (
            <Badge
              key={index}
              variant="secondary"
              className="text-xs font-medium px-2.5 py-1 bg-secondary/50 hover:bg-secondary/70 transition-colors"
            >
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 4 && (
            <Badge
              variant="outline"
              className="text-xs px-2.5 py-1 border-dashed"
              title={`+${project.techStack.length - 4} more`}
            >
              +{project.techStack.length - 4}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t pt-4 mt-2">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 border-2 border-background shadow-sm">
              <AvatarImage
                src={project.author.image || ""}
                alt={project.author.name}
                className="object-cover"
              />
              <AvatarFallback className="bg-primary/10 text-primary font-medium">
                {project.author.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-0.5">
              <p className="text-sm font-semibold leading-none">
                {project.author.name}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{formatDate(project.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-1.5">
            {project.githubUrl && (
              <LinkPreview url={project.githubUrl}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-lg hover:bg-secondary/50 transition-all relative group/btn"
                >
                  <Github className="h-4.5 w-4.5" />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">
                    GitHub Preview
                  </span>
                </Button>
              </LinkPreview>
            )}

            {project.demoUrl && (
              <LinkPreview url={project.demoUrl}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-lg hover:bg-secondary/50 transition-all relative group/btn"
                >
                  <Eye className="h-4.5 w-4.5" />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">
                    Live Preview
                  </span>
                </Button>
              </LinkPreview>
            )}
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
