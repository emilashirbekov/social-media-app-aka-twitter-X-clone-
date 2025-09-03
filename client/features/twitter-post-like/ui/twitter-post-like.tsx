import { useLikePost, useUnlikePost } from "@/entities/post/model";
import { Button } from "@/shared/ui/kit/button";
import { Heart } from "lucide-react";
import React, { useState } from "react";

interface TwitterPostLikeProps {
  postId: string;
  isLiked: boolean;
  _count: {
    likes?: number;
  };
}

export const TwitterPostLike = ({
  isLiked,
  _count,
  postId,
}: TwitterPostLikeProps) => {
  const [isLikedOnWeb, setIsLiked] = useState(isLiked);
  const { unlikePost } = useUnlikePost();
  const { likePost } = useLikePost();

  const isPostLikedByUser = false;

  const handleLike = () => {
    if (isPostLikedByUser) {
      unlikePost(postId);
      setIsLiked((prev) => !prev);
    }
    likePost(postId);
    setIsLiked((prev) => !prev);
  };

  return (
    <Button
      onClick={handleLike}
      variant="ghost"
      size="sm"
      className={`text-muted-foreground hover:text-red-500 hover:bg-red-500/10 p-2 ${
        isLikedOnWeb ? "text-red-500 fill-red-500" : ""
      }`}
    >
      <Heart className={`h-4 w-4 ${isLikedOnWeb ? "fill-current" : ""}`} />
      <span className="text-xs">{_count.likes}</span>
    </Button>
  );
};
