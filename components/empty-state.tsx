import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmptyState() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <FolderOpen className="h-16 w-16 text-muted-foreground" />
          </div>
          <CardTitle className="text-2xl">Belum ada project</CardTitle>
          <CardDescription>
            Portfolio project akan segera tersedia. Silakan kembali nanti.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button variant="outline" className="mt-2">
            Refresh
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
