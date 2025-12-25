import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { Calendar } from "lucide-react";

async function fetchUserProfile() {
  const response = await fetch("https://api.github.com/users/yifandev", {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user profile");
  }

  return response.json();
}

export default async function UserProfile() {
  "use cache";
  const userData = await fetchUserProfile();

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-4">
          <img
            src={userData.avatar_url}
            alt={userData.login}
            className="h-16 w-16 rounded-full border"
          />
          <div>
            <CardTitle>{userData.name || userData.login}</CardTitle>
            <CardDescription>@{userData.login}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          {userData.bio || "No bio available"}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">
            <Calendar className="mr-1 h-3 w-3" />
            Joined{" "}
            {new Date(userData.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {userData.public_repos} Repos
          </Badge>
          {userData.location && (
            <Badge variant="outline" className="text-xs">
              📍 {userData.location}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
