"use client";
import { ArrowLeft, Calendar, Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/kit/avatar";
import { Button } from "@/shared/ui/kit/button";
import { formatNumber } from "@/shared/lib/utils";
import { useGetProfile } from "@/entities/user/model";
import { getUserFromStorage } from "@/shared/api";
import { AsyncBoundary } from "@/shared/providers";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/kit/tabs";
import { useState } from "react";
import { UpdateUserModal } from "@/features/update-user";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("");
  const user = getUserFromStorage();
  const { profile, isLoading, error } = useGetProfile(user?.id);

  return (
    <AsyncBoundary
      error={error}
      isLoading={isLoading}
      loadingFallback={<div>Loading...</div>}
      errorFallback={(err) => {
        if (err instanceof Error) {
          return <div>Error: {err.message}</div>;
        }
        return <div>Unknown error</div>;
      }}
    >
      <div className="max-w-3xl w-full">
        <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border py-4 z-10">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="p-2">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">{profile?.name}</h1>
              <p className="text-sm text-muted-foreground">
                {formatNumber(profile?.count?.posts)} Tweets
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="h-48 bg-gradient-to-r bg-gray-600 relative overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>

          <div className="px-4 pb-4">
            <div className="flex justify-between items-start -mt-16 mb-4">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src={profile?.avatar} alt={profile?.name} />
                <AvatarFallback className="text-2xl">
                  {profile?.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div className="flex gap-2 mt-18">
                <UpdateUserModal
                  id={profile?.id}
                  avatar={profile?.avatar}
                  name={profile?.name}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold">{profile?.name}</h2>
                </div>
                <p className="text-muted-foreground">@{profile?.username}</p>
              </div>

              <p className="text-sm leading-relaxed">{profile?.bio}</p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {profile?.createdAt}</span>
                </div>
              </div>

              <div className="flex gap-6 text-sm">
                <div>
                  <span className="font-bold">
                    {formatNumber(profile?.count?.following)}
                  </span>{" "}
                  <span className="text-muted-foreground">Following</span>
                </div>
                <div>
                  <span className="font-bold">
                    {formatNumber(profile?.count?.followers)}
                  </span>{" "}
                  <span className="text-muted-foreground">Followers</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-12 bg-transparent border-b rounded-none">
            <TabsTrigger
              value="tweets"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              Tweets
            </TabsTrigger>
            <TabsTrigger
              value="replies"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              Replies
            </TabsTrigger>
            <TabsTrigger
              value="media"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              Media
            </TabsTrigger>
            <TabsTrigger
              value="likes"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              Likes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="replies" className="mt-0">
            <div className="p-8 text-center text-muted-foreground">
              <p>No replies yet</p>
            </div>
          </TabsContent>
          <TabsContent value="likes" className="mt-0">
            <div className="p-8 text-center text-muted-foreground">
              <p>No liked tweets to show</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AsyncBoundary>
  );
}
