import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/kit/avatar";
import { Button } from "@/shared/ui/kit/button";
import Image from "next/image";
import { TweetData } from "../model/types";

export const TweetCard = ({ tweet }: { tweet: TweetData }) => {
  const { content, imageUrl, author } = tweet;

  return (
    <div className="flex gap-3 p-4">
      <Avatar className="h-10 w-10">
        <AvatarImage
          src={author.avatar || "/placeholder.svg"}
          alt={author.username}
        />
        <AvatarFallback>{author.username.charAt(0)}</AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 mb-1">
          <span className="font-bold text-sm">{author.username}</span>
          <span className="text-muted-foreground text-sm">
            @{author.username}
          </span>
          <span className="text-muted-foreground text-sm">·</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="ml-auto h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Follow @{author.username}</DropdownMenuItem>
              <DropdownMenuItem>Add/remove from Lists</DropdownMenuItem>
              <DropdownMenuItem>Mute @{author.username}</DropdownMenuItem>
              <DropdownMenuItem>Block @{author.username}</DropdownMenuItem>
              <DropdownMenuItem>Report Tweet</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="text-sm mb-3 leading-normal">{content}</div>

        {imageUrl && (
          <div className="relative w-full h-1/5" style={{ height: "400px" }}>
            <Image
              src={imageUrl}
              alt="Background Image"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
              className="rounded-xl"
            />
          </div>
        )}
      </div>
    </div>
  );
};
