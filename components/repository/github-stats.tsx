import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { GitHubRepository, LanguageStat } from "@/types/repository";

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

export default async function GitHubStats() {
  "use cache";
  const repositories: GitHubRepository[] = await fetchRepositories();

  const stats = {
    totalRepos: repositories.length,
    forks: repositories.filter((repo: GitHubRepository) => repo.fork).length,
    original: repositories.filter((repo: GitHubRepository) => !repo.fork)
      .length,
    languages: getLanguagesStats(repositories),
    totalStars: repositories.reduce(
      (sum: number, repo: GitHubRepository) => sum + repo.stargazers_count,
      0
    ),
    totalForks: repositories.reduce(
      (sum: number, repo: GitHubRepository) => sum + repo.forks_count,
      0
    ),
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Repository Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Total Repositories</span>
            <span className="font-medium">{stats.totalRepos}</span>
          </div>
          <Progress value={100} className="h-2" />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Original Projects</span>
            <span className="font-medium">{stats.original}</span>
          </div>
          <Progress
            value={(stats.original / stats.totalRepos) * 100}
            className="h-2"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Forks</span>
            <span className="font-medium">{stats.forks}</span>
          </div>
          <Progress
            value={(stats.forks / stats.totalRepos) * 100}
            className="h-2"
          />
        </div>

        <div className="pt-4 border-t">
          <h4 className="text-sm font-medium mb-3">Top Languages</h4>
          <div className="space-y-3">
            {stats.languages.slice(0, 3).map((lang: LanguageStat) => (
              <div key={lang.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{lang.name}</span>
                  <span>{lang.count} repos</span>
                </div>
                <Progress
                  value={(lang.count / stats.totalRepos) * 100}
                  className="h-1.5"
                />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function getLanguagesStats(repositories: GitHubRepository[]): LanguageStat[] {
  const languageMap = new Map<string, number>();

  repositories.forEach((repo: GitHubRepository) => {
    if (repo.language) {
      languageMap.set(repo.language, (languageMap.get(repo.language) || 0) + 1);
    }
  });

  return Array.from(languageMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a: LanguageStat, b: LanguageStat) => b.count - a.count);
}
