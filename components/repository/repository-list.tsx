// app/repositories/components/repository-list.tsx
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Eye, GitFork, ExternalLink } from "lucide-react";

async function fetchRepositories() {
  "use cache";
  const response = await fetch("https://api.github.com/users/yifandev/repos", {
    next: { revalidate: 3600 }, // Revalidate setiap 1 jam
  });

  if (!response.ok) {
    throw new Error("Failed to fetch repositories");
  }

  return response.json();
}

export default async function RepositoryList() {
  "use cache";
  const repositories = await fetchRepositories();

  // Sort by stars (descending)
  const sortedRepos = [...repositories].sort(
    (a, b) => b.stargazers_count - a.stargazers_count
  );

  return (
    <div className="space-y-4">
      {sortedRepos.map((repo) => (
        <Card
          key={repo.id}
          className="overflow-hidden hover:shadow-md transition-shadow"
        >
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-lg">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      {repo.name}
                    </a>
                  </CardTitle>
                  {repo.fork && (
                    <Badge variant="secondary" className="text-xs">
                      Fork
                    </Badge>
                  )}
                  {repo.archived && (
                    <Badge variant="outline" className="text-xs">
                      Archived
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Updated {new Date(repo.updated_at).toLocaleDateString()}
                </p>
              </div>
              <Badge
                variant={repo.stargazers_count > 0 ? "default" : "outline"}
              >
                <Star className="mr-1 h-3 w-3" />
                {repo.stargazers_count}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pb-3">
            <p className="text-sm mb-3 line-clamp-2">
              {repo.description || "No description available"}
            </p>

            {repo.topics && repo.topics.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {repo.topics.slice(0, 5).map((topic: string) => (
                  <Badge key={topic} variant="secondary" className="text-xs">
                    {topic}
                  </Badge>
                ))}
              </div>
            )}

            {repo.language && (
              <div className="flex items-center text-sm text-muted-foreground">
                <span className="relative flex h-3 w-3 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
                </span>
                {repo.language}
              </div>
            )}
          </CardContent>

          <CardFooter className="pt-3 border-t">
            <div className="flex items-center justify-between w-full text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{repo.watchers_count}</span>
                </div>
                <div className="flex items-center gap-1">
                  <GitFork className="h-4 w-4" />
                  <span>{repo.forks_count}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4" />
                  <span>{repo.stargazers_count}</span>
                </div>
              </div>

              <Button size="sm" variant="ghost" asChild>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View
                </a>
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
