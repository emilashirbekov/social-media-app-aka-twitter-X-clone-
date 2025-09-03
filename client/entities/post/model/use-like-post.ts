import { QueryClient, useMutation } from "@tanstack/react-query";
import { likePostReq } from "../api/like-post";

export function useLikePost() {
  const queryClient = new QueryClient();

  const likeMutation = useMutation({
    mutationKey: ["likePost"],
    mutationFn: likePostReq,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get posts"] });
    },
  });

  const likePost = (postId: string) => {
    likeMutation.mutate(postId);
  };

  const errorMessage = likeMutation.isError
    ? likeMutation.error instanceof Error
      ? likeMutation.error.message
      : String(likeMutation.error)
    : undefined;

  return {
    likePost,
    isLoading: likeMutation.isLoading,
    errorMessage,
  };
}
