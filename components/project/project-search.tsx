import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function ProjectSearch() {
  return (
    <div className="relative w-full sm:w-64">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input placeholder="Cari project..." className="pl-10" />
    </div>
  );
}
