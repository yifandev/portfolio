import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Code } from "lucide-react";
import GitHubStats from "@/components/repository/github-stats";
import RepositoryList from "@/components/repository/repository-list";
import Link from "next/link";
import UserProfile from "@/components/repository/user-profile";
import ProfileSkeleton from "@/components/repository/profile-skeleton";
import StatsSkeleton from "@/components/repository/stats-skeleton";
import RepositoryListSkeleton from "@/components/repository/repo-list-skeleton";

export default async function RepositoryPage() {
  return (
    <div className="min-h-screen ">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                GitHub Repositories
              </h1>
              <p className="text-muted-foreground mt-2">
                Koleksi proyek dan kontribusi open-source saya
              </p>
            </div>
            <Button variant="outline" size="icon" asChild>
              <Link
                href="https://github.com/yifandev"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">Visit GitHub Profile</span>
              </Link>
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Stats */}
          <div className="lg:col-span-1 space-y-6">
            <Suspense fallback={<ProfileSkeleton />}>
              <UserProfile />
            </Suspense>

            <Suspense fallback={<StatsSkeleton />}>
              <GitHubStats />
            </Suspense>
          </div>

          {/* Main Content - Repositories */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">All Repositories</h2>
              <Badge variant="secondary" className="text-sm">
                <Code className="mr-2 h-3 w-3" />
                Latest Projects
              </Badge>
            </div>

            <Suspense fallback={<RepositoryListSkeleton />}>
              <RepositoryList />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
