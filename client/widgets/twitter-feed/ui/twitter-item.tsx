import { TweetCard, TweetData } from "@/entities/post";
import { CreateTwitterComment } from "@/features/create-twitter-comment";
import { TwitterPostLike } from "@/features/twitter-post-like";
import { Button } from "@/shared/ui/kit/button";
import { Card } from "@/shared/ui/kit/card";
import { Share } from "lucide-react";
import React from "react";

export const TwitterItem = ({ tweet }: { tweet: TweetData }) => {
  const { _count, isLiked } = tweet;

  return (
    <Card className="max-w-[544px] m-4 flex flex-col justify-center">
      <TweetCard tweet={tweet} />
      <div className="flex items-center justify-between mt-2 w-full max-w-md mx-auto">
        <div className="flex items-center">
          <CreateTwitterComment postId={tweet.id} />
          <span className="text-xs">{_count.comments}</span>
        </div>
        <TwitterPostLike isLiked={isLiked} _count={_count} postId={tweet.id} />
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 p-2"
        >
          <Share className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};
