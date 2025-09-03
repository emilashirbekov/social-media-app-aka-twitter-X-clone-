import { useMutation } from "@tanstack/react-query";
import { unlikePostReq } from "../api/unlike-post";

export function useUnlikePost() {
  const unlikeMutation = useMutation({
    mutationKey: ["unlikePost"],
    mutationFn: unlikePostReq,
  });

  const unlikePost = (postId: string) => {
    unlikeMutation.mutate(postId);
  };

  const errorMessage = unlikeMutation.isError
    ? unlikeMutation.error instanceof Error
      ? unlikeMutation.error.message
      : String(unlikeMutation.error)
    : undefined;

  return {
    unlikePost,
    isLoading: unlikeMutation.isLoading,
    errorMessage,
  };
}
