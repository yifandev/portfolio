import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Check, Filter, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Separator } from "../ui/separator";

interface ProjectFiltersProps {
  techStack: string[];
}

export default function ProjectFilters({ techStack }: ProjectFiltersProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Filter
          <Badge
            variant="secondary"
            className="ml-2 h-5 w-5 p-0 flex items-center justify-center"
          >
            2
          </Badge>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="tech-stack">Tech Stack</Label>
              <Button variant="ghost" size="sm" className="h-8 text-xs">
                Clear
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto p-1">
              {techStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="cursor-pointer hover:bg-secondary"
                >
                  {tech}
                  <Check className="h-3 w-3 ml-1" />
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Project Type</Label>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="cursor-pointer">
                Fullstack
              </Badge>
              <Badge variant="outline" className="cursor-pointer">
                Data Analysis
              </Badge>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="cursor-pointer">
                Featured
              </Badge>
              <Badge variant="outline" className="cursor-pointer">
                Recent
              </Badge>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
