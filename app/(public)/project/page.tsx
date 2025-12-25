import { cacheLife } from "next/cache";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Star } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProjectSearch from "@/components/project/project-search";
import ProjectFilters from "@/components/project/project-filters";
import EmptyState from "@/components/empty-state";
import prisma from "@/prisma/db";
import ProjectGrid from "@/components/project/project-grid";
import FeaturedProjectCard from "@/components/project/featured-project";

export default async function PageProject() {
  "use cache";
  cacheLife("hours");

  try {
    // Fetch projects with related data
    const projects = await prisma.project.findMany({
      where: {
        status: "PUBLISHED",
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
            role: true,
          },
        },
      },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    });

    if (projects.length === 0) {
      return <EmptyState />;
    }

    // Get unique tech stack for filtering
    const allTechStack = Array.from(
      new Set(projects.flatMap((project) => project.techStack))
    ).sort();

    // Group projects by type
    const projectsByType = {
      FULLSTACK: projects.filter((p) => p.type === "FULLSTACK"),
      DATA_ANALYSIS: projects.filter((p) => p.type === "DATA_ANALYSIS"),
    };

    return (
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-12 md:py-16 lg:py-20 border-b">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Portfolio <span className="text-primary">Projects</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Koleksi project profesional yang menunjukkan keahlian dan
                pengalaman dalam pengembangan perangkat lunak.
              </p>
            </div>
          </div>
        </section>

        <div className="container px-4 md:px-6 mx-auto py-8 md:py-12">
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">Semua Project</h2>
              <p className="text-muted-foreground">
                Menampilkan {projects.length} project
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <ProjectSearch />
              <ProjectFilters techStack={allTechStack} />
            </div>
          </div>

          {/* Featured Projects */}
          {/* {projects.some((p) => p.isFeatured) && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                <h3 className="text-xl font-semibold">Project Unggulan</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {projects
                  .filter((p) => p.isFeatured)
                  .map((project) => (
                    <FeaturedProjectCard key={project.id} project={project} />
                  ))}
              </div>
            </div>
          )} */}

          {/* Projects Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="all">Semua</TabsTrigger>
              <TabsTrigger value="fullstack">Fullstack</TabsTrigger>
              <TabsTrigger value="data-analysis">Data Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <ProjectGrid projects={projects} />
            </TabsContent>

            <TabsContent value="fullstack" className="mt-6">
              <ProjectGrid projects={projectsByType.FULLSTACK} />
            </TabsContent>

            <TabsContent value="data-analysis" className="mt-6">
              <ProjectGrid projects={projectsByType.DATA_ANALYSIS} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching projects:", error);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
            <CardDescription>
              Gagal memuat data project. Silakan coba lagi nanti.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {error instanceof Error
                ? error.message
                : "Terjadi kesalahan yang tidak diketahui"}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }
}
